interface WaitlistRequestBody {
  email?: string;
  featureSuggestion?: string;
  source?: "hero" | "cta" | "modal";
  turnstileToken?: string;
  website?: string; // Honeypot field for anti-bot defense
}

const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

/**
 * Anonymize client IP into a non-reversible SHA-256 hash
 * for GDPR/CCPA-compliant fraud telemetry without storing raw PII.
 */
async function hashIp(ip: string): Promise<string> {
  if (!ip) return "";
  const buffer = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * Verify Cloudflare Turnstile token server-side via official siteverify endpoint.
 */
async function verifyTurnstile(
  token: string | undefined,
  ip: string,
  host: string
): Promise<boolean> {
  const rawSecret = process.env.TURNSTILE_SECRET_KEY;
  // Sanitize TURNSTILE_SECRET_KEY to remove accidental surrounding quotes or whitespace
  const secretKey = rawSecret ? rawSecret.trim().replace(/^["']|["']$/g, "") : "";
  const cleanToken = token ? token.trim().replace(/^["']|["']$/g, "") : "";
  const isLocal = !host || host.includes("localhost") || host.includes("127.0.0.1");
  const isDev = process.env.NODE_ENV !== "production" || isLocal;

  // In local development or preview without configured Turnstile, allow mock tokens
  if (!secretKey) {
    if (!isDev) {
      console.error("[Turnstile] TURNSTILE_SECRET_KEY is not configured in production.", {
        hasSecretKey: false,
        hasToken: Boolean(cleanToken),
      });
    }
    return isDev;
  }

  // Allow explicit mock token during non-production testing and local workerd preview
  if (cleanToken === "mock-turnstile-token") {
    if (isDev) {
      return true;
    }
    console.error("[Turnstile] Mock token rejected in production environment.", {
      hasSecretKey: true,
      hasToken: true,
      host,
    });
    return false;
  }

  if (!cleanToken) {
    console.error("[Turnstile] Verification failed: missing token from client.", {
      hasSecretKey: true,
      hasToken: false,
    });
    return false;
  }

  const formData = new URLSearchParams();
  formData.append("secret", secretKey);
  formData.append("response", cleanToken);
  if (ip) {
    formData.append("remoteip", ip);
  }

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData.toString(),
    });

    if (!res.ok) {
      console.error("[Turnstile] siteverify HTTP non-200 response:", {
        status: res.status,
        statusText: res.statusText,
        hasSecretKey: Boolean(secretKey),
        hasToken: Boolean(cleanToken),
      });
      return false;
    }

    const outcome = (await res.json()) as {
      success?: boolean;
      "error-codes"?: string[];
      challenge_ts?: string;
      hostname?: string;
      action?: string;
      cdata?: string;
    };

    const siteverifySuccess = outcome.success === true;
    const errorCodes = outcome["error-codes"] || [];

    if (!siteverifySuccess) {
      console.error("[Turnstile] Verification failed:", {
        hasSecretKey: Boolean(secretKey),
        secretLength: secretKey.length,
        hasToken: Boolean(cleanToken),
        siteverifySuccess,
        errorCodes,
        hostname: outcome.hostname,
      });
    }

    return siteverifySuccess;
  } catch (error) {
    console.error("[Turnstile] Verification connection error:", {
      hasSecretKey: Boolean(secretKey),
      hasToken: Boolean(cleanToken),
      error: error instanceof Error ? error.message : String(error),
    });
    return false;
  }
}

/**
 * Pure Web-standard fetch to Supabase PostgREST endpoint.
 * Zero Node-only runtime dependencies, 100% Cloudflare workerd native.
 */
async function insertWaitlistLead({
  email,
  source,
  featureSuggestion,
  ipHash,
}: {
  email: string;
  source: string;
  featureSuggestion?: string;
  ipHash?: string;
}): Promise<{ success: boolean; duplicate: boolean; error?: string }> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/^["']|["']$/g, "");
  const key = (
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )?.trim().replace(/^["']|["']$/g, "");

  if (!url || !key) {
    console.warn("[Waitlist] Supabase credentials not configured; skipping DB insert.");
    return { success: false, duplicate: false, error: "missing-credentials" };
  }

  const endpoint = `${url}/rest/v1/waitlist`;
  const basePayload: Record<string, unknown> = {
    email,
    ...(featureSuggestion ? { feature_suggestion: featureSuggestion } : {}),
    ...(ipHash ? { ip_hash: ipHash } : {}),
  };

  try {
    // 1. Attempt insert with 'source' column first
    let res = await fetch(endpoint, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ ...basePayload, source }),
    });

    // 2. If 'source' column does not exist yet (PGRST204 / 400), retry without it
    if (res.status === 400) {
      const errBody = (await res.clone().json().catch(() => null)) as {
        code?: string;
        message?: string;
      } | null;
      if (errBody?.code === "PGRST204" || errBody?.message?.includes("source")) {
        res = await fetch(endpoint, {
          method: "POST",
          headers: {
            apikey: key,
            Authorization: `Bearer ${key}`,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify(basePayload),
        });
      }
    }

    if (res.ok || res.status === 201) {
      console.log("[Waitlist] Supabase lead inserted successfully:", email);
      return { success: true, duplicate: false };
    }

    // Parse error response
    const errData = (await res.json().catch(() => ({}))) as {
      code?: string;
      message?: string;
      hint?: string;
    };
    const errCode = errData.code || "";
    const errMsg = errData.message || "";

    // 3. Duplicate check (Postgres code 23505)
    const isDuplicate =
      errCode === "23505" ||
      errMsg.includes("duplicate") ||
      errMsg.includes("already exists");

    if (isDuplicate) {
      console.log("[Waitlist] Duplicate lead in Supabase:", email);
      return { success: true, duplicate: true };
    }

    // 4. Permission pending or schema error: Log clear diagnostic
    console.error(`[Waitlist] Supabase insert warning (${res.status} / ${errCode}):`, errMsg);
    if (errCode === "42501") {
      console.warn(
        "[Waitlist] Table permission pending. Run in Supabase SQL Editor: GRANT ALL ON TABLE public.waitlist TO anon, authenticated, service_role;"
      );
    }

    return { success: false, duplicate: false, error: errCode || errMsg };
  } catch (fetchErr) {
    console.error("[Waitlist] Supabase connection error:", fetchErr);
    return { success: false, duplicate: false, error: String(fetchErr) };
  }
}

/**
 * Dispatches an email with primary Resend REST API and automatic fallback to Brevo REST API.
 * 100% Cloudflare Edge compatible using standard native fetch().
 */
async function sendEmailWithFallback({
  to,
  subject,
  html,
  role,
}: {
  to: string;
  subject: string;
  html: string;
  role: string;
}): Promise<void> {
  const resendApiKey = process.env.RESEND_API_KEY?.trim().replace(/^["']|["']$/g, "");
  const brevoApiKey = process.env.BREVO_API_KEY?.trim().replace(/^["']|["']$/g, "");
  const resendFrom = "ValidatorVc <onboarding@resend.dev>";
  const brevoSenderEmail = (
    process.env.BREVO_SENDER_EMAIL || "purneshwar.dev@gmail.com"
  )
    .trim()
    .replace(/^["']|["']$/g, "");

  let sentViaResend = false;

  // 1. Primary: Try Resend REST API
  if (resendApiKey) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [to],
          subject,
          html,
        }),
      });

      if (resendRes.ok) {
        const resendData = (await resendRes.json().catch(() => null)) as {
          id?: string;
          error?: unknown;
          statusCode?: number;
        } | null;

        if (resendData && (resendData.error || (resendData.statusCode && resendData.statusCode >= 400))) {
          console.warn(
            `[Email] Resend returned 2xx but contained error payload for ${role}:`,
            JSON.stringify(resendData.error || resendData)
          );
        } else {
          console.log(
            `[Email] ${role} email dispatched successfully via resend. ID: ${resendData?.id || "ok"}`
          );
          sentViaResend = true;
          return;
        }
      } else {
        const resendErrText = await resendRes.text().catch(() => "");
        console.warn(
          `[Email] Resend returned non-2xx (${resendRes.status}) for ${role}: ${resendErrText}. Attempting Brevo auto-fallback...`
        );
      }
    } catch (resendErr) {
      console.warn(`[Email] Resend connection exception for ${role}:`, resendErr);
    }
  }

  // 2. Automatic Fallback: Try Brevo REST API
  if (!sentViaResend && brevoApiKey) {
    try {
      const brevoRes = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          accept: "application/json",
          "api-key": brevoApiKey,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          sender: { name: "ValidatorVc", email: brevoSenderEmail },
          to: [{ email: to }],
          subject,
          htmlContent: html,
        }),
      });

      if (brevoRes.ok) {
        const brevoData = (await brevoRes.json().catch(() => null)) as {
          messageId?: string;
        } | null;
        console.log(
          `[Email] ${role} email dispatched successfully via brevo-fallback. Message ID: ${brevoData?.messageId || "sent"}`
        );
        return;
      }

      const brevoErrText = await brevoRes.text().catch(() => "");
      console.warn(
        `[Email] Brevo fallback returned non-2xx (${brevoRes.status}) for ${role}: ${brevoErrText}`
      );
    } catch (brevoErr) {
      console.warn(`[Email] Brevo fallback connection exception for ${role}:`, brevoErr);
    }
  }

  if (!resendApiKey && !brevoApiKey) {
    console.warn(`[Email] Neither RESEND_API_KEY nor BREVO_API_KEY configured for ${role}.`);
  }
}

/**
 * Non-blocking multi-provider email dispatch:
 * 1. Confirmation receipt to the registered founder (Resend -> Brevo fallback).
 * 2. Instant notification alert to founder (purneshwar.dev@gmail.com).
 */
async function dispatchNotificationEmails(
  email: string,
  source: string,
  featureSuggestion?: string
) {
  const founderAlertEmail = "purneshwar.dev@gmail.com";

  // 1. User confirmation HTML
  const userHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>You're on the ValidatorVc Priority Waitlist</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #FAFAFA; color: #111114; padding: 40px 20px; line-height: 1.6;">
        <div style="max-width: 560px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E4E4E7; border-radius: 16px; padding: 36px;">
          <div style="margin-bottom: 24px;">
            <span style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; color: #10B981; background: #ECFDF5; border: 1px solid #A7F3D0; padding: 4px 10px; rounded-full: 9999px;">
              Priority Access Queue
            </span>
          </div>
          <h1 style="font-size: 24px; font-weight: 800; color: #09090B; margin: 0 0 16px 0; letter-spacing: -0.02em;">
            You&apos;re on the priority waitlist.
          </h1>
          <p style="font-size: 15px; color: #52525B; margin: 0 0 20px 0;">
            Thanks for joining ValidatorVc. We are batching early founder invites to preserve zero-latency querying across our 100+ live database scrapers (SEC EDGAR, PitchBook, USPTO, and GitHub telemetry).
          </p>
          <div style="background: #F4F4F5; border: 1px solid #E4E4E7; border-radius: 12px; padding: 18px; margin: 24px 0;">
            <p style="font-size: 13px; font-weight: 600; color: #18181B; margin: 0 0 6px 0;">
              What happens next?
            </p>
            <p style="font-size: 13px; color: #71717A; margin: 0;">
              Yashi will invite you in the upcoming cohort. You will receive an exclusive access key to run full 15-page empirical venture audits on your startup thesis.
            </p>
          </div>
          <p style="font-size: 13px; color: #71717A; border-top: 1px solid #E4E4E7; padding-top: 20px; margin: 24px 0 0 0;">
            ValidatorVc • Empirical Venture Intelligence • <a href="https://validatorvc.com" style="color: #6366F1; text-decoration: none;">validatorvc.com</a>
          </p>
        </div>
      </body>
    </html>
  `;

  // 2. Founder notification alert HTML
  const founderHtml = `
    <!DOCTYPE html>
    <html>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #09090B; color: #FAFAFA; padding: 32px 20px;">
        <div style="max-width: 520px; margin: 0 auto; background: #111114; border: 1px solid #27272A; border-radius: 14px; padding: 28px;">
          <h2 style="font-size: 18px; font-weight: 700; color: #10B981; margin: 0 0 12px 0;">
            [New Waitlist Lead] ValidatorVc
          </h2>
          <p style="font-size: 14px; margin: 0 0 8px 0;">
            <strong>Email:</strong> <span style="font-family: monospace; color: #A5B4FC;">${email}</span>
          </p>
          <p style="font-size: 14px; margin: 0 0 8px 0;">
            <strong>Source:</strong> ${source}
          </p>
          <p style="font-size: 14px; margin: 0 0 8px 0;">
            <strong>Timestamp (UTC):</strong> ${new Date().toISOString()}
          </p>
          ${
            featureSuggestion
              ? `<div style="margin-top: 16px; padding: 12px; background: #18181B; border-radius: 8px; border: 1px solid #3F3F46;">
                  <strong style="font-size: 12px; text-transform: uppercase; color: #A1A1AA;">Feature Suggestion:</strong>
                  <p style="font-size: 13px; margin: 6px 0 0 0; color: #E4E4E7;">${featureSuggestion}</p>
                 </div>`
              : ""
          }
        </div>
      </body>
    </html>
  `;

  const userEmailPromise = sendEmailWithFallback({
    to: email,
    subject: "You're on the ValidatorVc priority queue",
    html: userHtml,
    role: "user-welcome",
  });

  const founderEmailPromise = sendEmailWithFallback({
    to: founderAlertEmail,
    subject: `[ValidatorVc Signup] ${email} (${source})`,
    html: founderHtml,
    role: "founder-alert",
  });

  await Promise.allSettled([userEmailPromise, founderEmailPromise]);
}

export async function POST(request: Request): Promise<Response> {
  try {
    let body: WaitlistRequestBody;
    try {
      body = await request.json();
    } catch {
      return Response.json(
        { success: false, message: "Invalid JSON request payload." },
        { status: 400 }
      );
    }

    // 1. Honeypot check: If hidden 'website' field is populated, silently return 200
    if (body.website && body.website.trim().length > 0) {
      return Response.json(
        { success: true, message: "Successfully added to waitlist." },
        { status: 200 }
      );
    }

    // 2. Validate email format
    const rawEmail = body.email ? body.email.trim().toLowerCase() : "";
    if (!rawEmail || !EMAIL_REGEX.test(rawEmail) || rawEmail.length > 254) {
      return Response.json(
        { success: false, message: "Please provide a valid founder email address." },
        { status: 400 }
      );
    }

    // 3. Validate optional inputs
    const featureSuggestion = body.featureSuggestion
      ? body.featureSuggestion.trim().slice(0, 300)
      : undefined;
    const source = body.source && ["hero", "cta", "modal"].includes(body.source)
      ? body.source
      : "hero";

    // 4. Resolve client IP and verify Turnstile token
    const clientIp =
      request.headers.get("cf-connecting-ip") ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "";
    const requestHost = request.headers.get("host") || "";

    const isHumanVerified = await verifyTurnstile(body.turnstileToken, clientIp, requestHost);
    if (!isHumanVerified) {
      return Response.json(
        { success: false, message: "Bot verification failed. Please complete the security check." },
        { status: 400 }
      );
    }

    // 5. Database-First Insertion into Supabase (Pure Web-standard fetch)
    const ipHashed = await hashIp(clientIp);
    const dbResult = await insertWaitlistLead({
      email: rawEmail,
      source,
      featureSuggestion,
      ipHash: ipHashed,
    });

    if (dbResult.duplicate) {
      return Response.json(
        {
          success: true,
          duplicate: true,
          message: "You're already on the priority list! We'll notify you soon.",
        },
        { status: 200 }
      );
    }

    // 6. DB-First + Non-Blocking Multi-Provider Email Notifications
    // (Resend primary -> Brevo automatic fallback)
    try {
      await dispatchNotificationEmails(rawEmail, source, featureSuggestion);
    } catch (emailErr) {
      // Non-blocking: email failures or rate limits never drop a successful signup
      console.error("[Waitlist] Notification email dispatch warning (non-blocking):", emailErr);
    }

    return Response.json(
      {
        success: true,
        duplicate: false,
        message: "You're on the priority waitlist! Yashi will invite you soon.",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("Unexpected waitlist route exception:", err);
    return Response.json(
      { success: false, message: "A server error occurred. Please try again." },
      { status: 500 }
    );
  }
}
