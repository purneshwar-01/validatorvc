"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, AlertCircle, Loader2 } from "lucide-react";
import { TurnstileWidget, type TurnstileWidgetHandle } from "./turnstile-widget";

export function CtaSection() {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [duplicate, setDuplicate] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = React.useState<string | null>(null);
  const [turnstileError, setTurnstileError] = React.useState<string | null>(null);
  const [honeypot, setHoneypot] = React.useState("");

  const turnstileRef = React.useRef<TurnstileWidgetHandle | null>(null);
  const turnstileTokenRef = React.useRef<string | null>(null);

  const handleTurnstileSuccess = React.useCallback((token: string) => {
    setTurnstileToken(token);
    turnstileTokenRef.current = token;
    setTurnstileError(null);
  }, []);

  const handleTurnstileError = React.useCallback((err?: unknown) => {
    const code = err ? String(err) : "error";
    console.error(`[CTA] Turnstile client error: ${code}`);
    setTurnstileError(code);
    setTurnstileToken(null);
    turnstileTokenRef.current = null;
  }, []);

  const handleTurnstileExpire = React.useCallback(() => {
    setTurnstileToken(null);
    turnstileTokenRef.current = null;
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid founder email address.");
      return;
    }

    const siteKey = (process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "")
      .trim()
      .replace(/^["']|["']$/g, "");
    let token = turnstileTokenRef.current;

    // If Turnstile reported a client error, fail early with code
    if (turnstileError) {
      setErrorMsg(`Verification error (${turnstileError}). Please reload or check adblocker.`);
      turnstileRef.current?.reset();
      return;
    }

    // If Turnstile site key is configured and token is not ready yet, wait up to 2.5s
    if (siteKey && !token) {
      setLoading(true);
      const start = Date.now();
      while (!token && !turnstileError && Date.now() - start < 2500) {
        await new Promise((resolve) => setTimeout(resolve, 200));
        token = turnstileTokenRef.current;
      }

      if (turnstileError) {
        setLoading(false);
        setErrorMsg(`Verification error (${turnstileError}). Please reload or check adblocker.`);
        turnstileRef.current?.reset();
        return;
      }

      if (!token) {
        setLoading(false);
        setErrorMsg("Security check pending. Please complete the verification check.");
        turnstileRef.current?.reset();
        return;
      }
    }

    const finalToken =
      token || (process.env.NODE_ENV !== "production" ? "mock-turnstile-token" : "");

    if (!finalToken) {
      setErrorMsg("Please complete the security check to continue.");
      turnstileRef.current?.reset();
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          source: "cta",
          turnstileToken: finalToken,
          website: honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setErrorMsg(data.message || "Failed to join waitlist. Please try again.");
        setTurnstileToken(null);
        turnstileTokenRef.current = null;
        turnstileRef.current?.reset();
      } else {
        setSubmitted(true);
        if (data.duplicate) {
          setDuplicate(true);
        }
      }
    } catch {
      setErrorMsg("Connection error. Please try again.");
      setTurnstileToken(null);
      turnstileTokenRef.current = null;
      turnstileRef.current?.reset();
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="waitlist"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 scroll-mt-24"
    >
      <div className="relative rounded-3xl border border-border/80 bg-surface backdrop-blur-xl p-8 sm:p-12 lg:p-16 shadow-2xl overflow-hidden text-center max-w-5xl mx-auto">
        <div className="max-w-2xl mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="section-h2 font-display text-foreground leading-[1.12]">
              Don&apos;t Waste 6 Months on the Wrong Idea. Validate in 60 Seconds.
            </h2>
          </motion.div>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl mx-auto font-sans">
            Stop building in the dark. Stress-test your venture thesis against 100+ live databases before writing code.
          </p>

          {/* Waitlist Form */}
          <div className="w-full max-w-md mx-auto pt-2">
            {submitted ? (
              <div className="p-4 rounded-2xl border border-accent-success/30 bg-accent-success/10 text-accent-success text-sm font-medium flex items-center justify-center gap-2.5">
                <Check className="w-4 h-4 shrink-0" />
                <span>
                  {duplicate
                    ? "You're already on the priority list! We'll notify you as soon as invites open."
                    : "You're on the priority waitlist! We'll be in touch soon."}
                </span>
              </div>
            ) : (
              <div className="space-y-2">
                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col sm:flex-row items-center gap-2.5 p-1 rounded-2xl border border-border bg-surface shadow-xs"
                >
                  {/* Honeypot field for anti-bot protection */}
                  <input
                    type="text"
                    name="website"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter founder email..."
                    required
                    disabled={loading}
                    className="w-full bg-transparent px-4 py-2.5 text-sm text-foreground placeholder:text-zinc-500 dark:placeholder:text-zinc-400 outline-hidden font-sans"
                    aria-label="Founder email address for final waitlist"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto shrink-0 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-[background-color,box-shadow,transform] duration-150 active:scale-[0.98] shadow-xs hover:shadow-primary/25 cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50 font-sans"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Joining...</span>
                      </>
                    ) : (
                      <>
                        <span>Get Early Access</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

                {/* Cloudflare Turnstile Verification Widget */}
                <TurnstileWidget
                  ref={turnstileRef}
                  id="cta-turnstile"
                  onSuccess={handleTurnstileSuccess}
                  onError={handleTurnstileError}
                  onExpire={handleTurnstileExpire}
                  className="my-2 min-h-[65px] flex items-center justify-center w-full"
                />

                {errorMsg && (
                  <div className="flex items-center justify-center gap-1.5 text-xs text-accent-danger font-sans px-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Crisp Inline Trust Caption */}
          <p className="text-xs text-muted-foreground font-sans pt-2">
            Instant priority queue access · Zero spam guaranteed · 100% confidential audit telemetry
          </p>
        </div>
      </div>
    </section>
  );
}

export default CtaSection;

