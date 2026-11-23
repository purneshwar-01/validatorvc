# Antigravity Build Prompts (Phase 1) — ValidatorVc

**Purpose:** Chunked, deterministic, copy-pasteable execution prompts for Antigravity or AI coding agents to implement Phase 1 without ambiguity or regressions.  
**Strict Implementation Standard:** Before running any prompt, the agent must check `@docs/00_MASTER_ROADMAP.md`, `@docs/01_PRD_PRODUCT_REQUIREMENTS.md`, `@docs/02_TRD_TECH_ARCHITECTURE.md`, `@docs/03_DESIGN_SYSTEM.md`, and `@AGENTS.md`. Zero speculative code outside specifications.

---

## Universal Post-Implementation Security & Bug-Fix Gate (Tier 1)
Every build step below MUST conclude with this mandatory verification checklist before proceeding to the next prompt:
1. **Security & Vulnerability Review:** Run `/cc-skill-security-review`, `/cloudflare-security-audit`, and `/007` across modified files.
2. **Defect & Code Hygiene Review:** Run `/find-bugs` and `/ponytail-review` to eliminate logic flaws, unhandled exceptions, and dead code bloat.
3. **Secret Leak Detection:** Run `trufflehog` (or regex entropy scan) over changed files to guarantee zero leaked tokens or keys.
4. **Static Analysis (SAST):** Run `semgrep` on modified endpoints and components.
5. **Zero-Defect Enforcement:** All warnings and issues must be resolved before proceeding.

---

## Prompt 1: Project Scaffolding, Tailwind CSS v4 & Theme System

```markdown
/spec-driven-development /nextjs-best-practices /tailwind-4-docs /shadcn /ui-ux-pro-max /verification-before-completion

You are building Step 1 of Phase 1 for ValidatorVc (validatorvc.com) following @docs/01_PRD_PRODUCT_REQUIREMENTS.md, @docs/02_TRD_TECH_ARCHITECTURE.md, and @docs/03_DESIGN_SYSTEM.md.

### Task Objectives:
1. Initialize a clean Next.js 15+ App Router application with TypeScript and Tailwind CSS v4.
2. Configure Tailwind CSS v4 `@theme` block in `src/app/globals.css` with the exact color tokens from @docs/03_DESIGN_SYSTEM.md:
   - Light Mode (Default): Background `#FAFAFA`, Surface `#FFFFFF`, Border `#E4E4E7`, Primary Text `#09090B`, Muted Text `#52525B`.
   - Dark Mode: Background `#09090B`, Surface `#111114`, Border `#27272A`, Primary Text `#FAFAFA`, Muted Text `#A1A1AA`.
   - Brand & Semantic Accents: Primary Cobalt `#2563EB`, Hover `#1D4ED8`, Validation Green `#10B981`, Coral `#F43F5E`, Amber `#F59E0B`.
3. Install shadcn/ui primitives (`@radix-ui/react-dialog`, `@radix-ui/react-accordion`, `@radix-ui/react-slot`) and `lucide-react`.
4. Configure Kokonut UI registry in `components.json` (`@kokonutui`: `https://kokonutui.com/r/{name}.json`):
   - Install `@kokonutui/pull-cord` and build `TopCornerLamp` (`src/components/top-corner-lamp.tsx`):
     - Mounted fixed at top-right corner (`fixed top-0 right-[-10px] sm:right-2 md:right-4 lg:right-8 z-40`).
     - Compact responsive scaling: `scale-[0.42]` (mobile) to `scale-[0.56]` (desktop).
     - Integrated with `next-themes` to toggle Light/Dark mode with animated amber ambient glow when ON.
   - Install `@kokonutui/background-paths` in `src/components/reactive-background.tsx` for ambient contour paths.
   - Install `@kokonutui/dot-field` in `src/components/kokonutui/dot-field.tsx` and integrate as the interactive halftone background membrane of `HeroSection`.
5. Implement a ThemeProvider (`next-themes`) supporting system preference and 1-click Light/Dark toggling with zero flash of unstyled content (FOUC).
6. Build the sticky `Navbar` component:
   - Left: Logo from `public/brand/logo-static.jpg` wrapped in a polished protective badge (`border border-border/40 bg-surface/80 rounded-lg p-1 w-9 h-9 flex items-center justify-center overflow-hidden`) to eliminate harsh white rectangular contrast against Dark Mode (`#09090B`), paired with monospace text `ValidatorVc` and `v1.0-beta` pill.
   - Center: Smooth-scroll anchor links (`Social Proof`, `Problem`, `Solution`, `How It Works`, `FAQ`). All section targets (`#social-proof`, `#problem`, `#solution`, `#how-it-works`, `#faq`, `#waitlist`) implement `scroll-mt-24`.
   - Right: "Join Waitlist ->" primary button (theme toggle handled independently by corner pull-cord lamp).
7. Build the minimalist `Footer` component with status indicator (`● All Systems Operational`), links, and copyright.

### Verification & Security Gate (Tier 1):
- `npm run build` succeeds with zero TypeScript or styling warnings.
- Light/Dark mode toggles cleanly without layout shift or harsh white logo boundaries.
- Run `/cc-skill-security-review`, `/007`, `/find-bugs`, and `/ponytail-review` on created files.
- Run secret and SAST checks; resolve all findings before completing Step 1.
```

---

## Prompt 2: 2.9s MP4 Preloader & High-Weight Asset Streaming Pipeline

```markdown
/ui-ux-pro-max /core-web-vitals /verification-before-completion

You are building Step 2 of Phase 1 for ValidatorVc following @docs/01_PRD_PRODUCT_REQUIREMENTS.md and @docs/02_TRD_TECH_ARCHITECTURE.md.

### Task Objectives:
1. Create `PreloaderOverlay.tsx` mounted at the root layout of the application:
   - Renders `public/brand/logo-intro.mp4` as an unmuted/muted autoplaying video centered over `#09090B`.
   - Video attributes: `playsInline`, `autoPlay`, `muted`, `preload="auto"`.
   - Exact runtime: 2.9 seconds. Provide an accessible "Skip Intro [Esc]" button in the top-right corner.
2. Implement Background Pre-warming & Strict Non-Blocking Cap:
   - While the video plays, initiate non-blocking background fetching (`fetch` with `Cache-Control: immutable`) for:
     - `public/models/character.vrm`
     - `public/animations/Walking.fbx`
     - `public/animations/Waving.fbx`
   - **Non-Blocking Cap:** Reveal the Hero immediately as soon as the 2.9s video ends. On slow 3G/4G connections, NEVER trap the user waiting for the 17.4 MB VRM model. The Hero and Waitlist remain fully interactive; Yashi fades in smoothly once her 3D rig finishes compiling.
3. Implement Seamless Handoff:
   - On video completion or skip: Animate overlay opacity from 1 to 0 over 600ms (`ease: "power2.out"`).
   - Once opacity reaches 0, unmount overlay from DOM (`display: none`) and dispatch custom event `preloaderComplete` to trigger the Hero sequence.
   - Prevent all Layout Shift (CLS = 0.000).

### Verification & Security Gate (Tier 1):
- Video plays smoothly on first page visit; skips cleanly on Escape.
- Seamless crossfade into Hero content with zero flash or white screen.
- Run `/cc-skill-security-review`, `/find-bugs`, and `/ponytail-review`; resolve all findings before proceeding.
```

---

## Prompt 3: Tight 100vh Hero, Single Unified GSAP ScrollTrigger & In-Laptop Portal

```markdown
/scroll-world /gsap-scrolltrigger /ui-ux-pro-max /verification-before-completion

You are building Step 3 of Phase 1 for ValidatorVc following @docs/01_PRD_PRODUCT_REQUIREMENTS.md, @docs/02_TRD_TECH_ARCHITECTURE.md, and @docs/03_DESIGN_SYSTEM.md.

### Task Objectives:
1. Lock Tight `100vh` Hero Framing (`scroll = 0`):
   - Engineered compact top padding below the floating Navbar (`pt-16 sm:pt-20 pb-4`) so entire Hero (H1 + subtext + 3 feature pills + Waitlist form + trust line) fits cleanly within `100vh` without vertical clipping.
   - Yashi fills the full right half (`~52–55%` width, full height from below Navbar to bottom of `100vh`), centered and bottom-aligned with generous top headroom so head/hair is never cropped.
   - Strictly remove all rectangular borders, outer cards, box-shadows, `"Yashi • Active Partner"` badge, and `"Scroll to scrub"` captions.
   - Below-the-fold sections (`Startup Audit`, `Sticky Cards`) remain completely hidden below the pin spacer until unpinning — zero text overlap.
2. Render Native Alpha-Transparent `<canvas>` (`YashiScrollCanvas`):
   - Sequence assets: `public/brand/yashi-frames/1.png`..`41.png` (41 true alpha-transparent PNGs, 1920x1080).
   - Use standard 2D canvas `ctx.clearRect` on every frame draw with `devicePixelRatio` clamped at `Math.min(window.devicePixelRatio, 2)`.
   - Zero `mix-blend-multiply` or `rembg` hacks — render natively transparent pixels across both Light and Dark mode.
   - Zero-Latency Initial Paint: Frame `1.png` paints eagerly on mount for 0ms LCP delay.
   - Progressive Background Preload: Frames `2.png`..`41.png` preload asynchronously in background batches without locking the main thread.
3. Single Unified GSAP ScrollTrigger Timeline (`pin: true`, `pinSpacing: true`, `anticipatePin: 1`, `scrub: 0.35`, `end: "+=2200"`):
   - **0% → 55% scroll (Pinned Scrubbing & Copy Fade):** Frames `1.png → 25.png` scrub smoothly while Hero remains pinned at `100vh`. Left copy fades out (`opacity: 1 → 0`, `y: 0 → -24px` starting at progress 0.15 to stop initial wobble) and canvas translates toward horizontal center.
   - **55% → 100% scroll (In-Laptop Preview & Non-Clipping Portal Zoom):** Frames `26.png → 41.png` scrub as Yashi holds the dark laptop screen toward camera. The `Autonomous B2B Workflow Agent` preview card is locked dead-center strictly inside the black laptop screen (`scale: ~0.28–0.33, xPercent: 22, yPercent: 4, borderRadius: 12px, overflow: hidden`) during mid-zoom (55%–80%), then smoothly expands to **exact `scale: 1.0`** (NEVER > 1.0) centered in the viewport at 95%–100% progress.
   - **Clean Unpin & Smooth Handoff:** Unpins cleanly at 100% into the full interactive page (`Startup Audit` → `Sticky Cards` → `Validation Sandbox` → ...), reversing smoothly back to Frame 1 on scroll up with zero abrupt jump.
   - Wrap all GSAP animations in `gsap.context()` with mandatory `ctx.revert()` cleanup on unmount.
4. Navigation & Z-Index Guarantees:
   - Ensure Navbar (`z-50`) and `TopCornerLamp` (`z-50`) remain clickable at all times.
   - Ensure Navbar anchor links (`#how-it-works`, `#sources`, `#preview`, `#faq`) scroll accurately past the GSAP pin spacer.
5. Accessibility & Mobile Standards:
   - On `prefers-reduced-motion: reduce`, disable scroll scrubbing/pinning and display stationary frame `1.png`.

### Verification & Security Gate (Tier 1):
- `1.png` renders immediately on cold load with zero card outline or white box.
- Hero pins at `100vh` during scroll; in-laptop preview appears inside screen and scales to fill `100vw × 100vh` before unpinning.
- Below-the-fold content has zero bleed or text overlap during the pin sequence.
- Clean `ctx.revert()` on unmount with 0 console errors.
- Run `/cc-skill-security-review`, `/find-bugs`, and `/ponytail-review`; resolve all findings before proceeding.
```

---

## Prompt 4: Interactive Landing Page Showcase Sections

```markdown
/ui-ux-pro-max /gsap-scrolltrigger /copywriting /verification-before-completion

You are building Step 4 of Phase 1 for ValidatorVc following @docs/01_PRD_PRODUCT_REQUIREMENTS.md and @docs/03_DESIGN_SYSTEM.md.

### Task Objectives:
Implement the 7-Step High-Converting Page Architecture:
1. **Hero (100vh Pinned Laptop Portal):**
   - 41-frame alpha-transparent canvas scrubbing (`1.png..41.png`), `@kokonutui/dot-field` halftone membrane, Hero 3D Depth Sandwich (`"VALIDATE"` watermark on right half behind Yashi's upper shoulders/head), clean reload scroll reset, and expanding in-laptop report card with `@kokonutui/metric-card` sparkline.
   - High-trust copy: "Validate Your Startup In 60 Seconds" / "Without wasting 6 months building something nobody wants" with `Instrument Serif` italic accents and a sleek inline editorial trust strip.
2. **Social Proof (Founder Proof Cards & Real Monochrome SVG Logo Marquee) (`#social-proof`):**
   - Positioned immediately after Hero to anchor trust in first 5 seconds.
   - Metrics: `$140,000 saved`, `6 Months runway saved`, `100% IP check` equipped with `@kokonutui/metric-card` micro-sparklines and sharp editorial quote layout (generic "20" blue square icons removed).
   - Dual-track velocity-boosted marquee with inline monochrome SVG brand logos (50s/55s base speed, hover pause).
3. **Problem Statement (`#problem`):**
   - Word-by-word scroll-scrubbed statement followed by 3 Problem Trap cards with `clip-path` curtain wipe reveals and custom visual telemetry meters (Market Saturation, 6-Month Burn, AI Sycophancy vs Reality; generic red circle icons removed).
4. **Solution / Value (Startup Audit, PageFlip Dossier, X-Ray Wipe Slider & Validation Sandbox) (`#solution`):**
   - 15-Page Startup Audit 3D tilt preview + `@kokonutui/page-flip` 6-page interactive flippable audit dossier + Swiss-typography Before/After X-Ray Wipe Slider + Interactive Validation Sandbox with `@kokonutui/apple-activity-card` 3-ring live gauges.
5. **How It Works (3 Steps) (`#how-it-works`):**
   - 3 progressive sticky stacking cards (`01: Thesis Stress-Test`, `02: 100+ Live Scrapers`, `03: VC-Ready Scorecard`) with live visual activity rings/bars.
   - Step 02 mini badge enforced with `whitespace-nowrap px-3 py-1`.
6. **Beta FAQs (`#faq`):**
   - 6 accessible collapsible FAQ items with pure CSS Radix accordion keyframe animations.
7. **Final Benefit-Driven CTA & Minimalist Footer (`#waitlist`):**
   - High-impact closing headline + waitlist form + clean architectural framing (removal of "Phase 1 Private Beta" filler pill and redundant bottom pills) + clean footer (`validatorvc.com`, `purneshwar.dev@gmail.com`).
8. **Navigation Offsets & Motion Craft (`emilkowalski/skills`):**
   - Global `scroll-mt-24` on all section targets (`#social-proof`, `#problem`, `#solution`, `#how-it-works`, `#faq`, `#waitlist`).
   - Hardened `2.9s` non-blocking preloader with session tracking.

### Verification & Security Gate (Tier 1):
- All animations maintain 60 FPS.
- Zero purple AI gradients; clean Linear/Stripe dark and light styling.
- Responsive and readable across mobile, tablet, and desktop viewports.
- Run `/cc-skill-security-review`, `/find-bugs`, and `/ponytail-review`; resolve all findings before proceeding.
```

---

## Prompt 5: Edge Waitlist API, Cloudflare Turnstile, Supabase & Resend Dual-Alert Integration

```markdown
/nextjs-on-cloudflare /cloudflare-security-audit /cc-skill-security-review /find-bugs /resend /verification-before-completion

You are building Step 5 of Phase 1 for ValidatorVc following @docs/01_PRD_PRODUCT_REQUIREMENTS.md, @docs/02_TRD_TECH_ARCHITECTURE.md, and @docs/04_DATABASE_SCHEMA.sql.

### Task Objectives:
1. Build 100% Cloudflare Edge API Route `src/app/api/waitlist/route.ts` (`export const runtime = 'edge';`):
   - Zero Node-only packages (`nodemailer`, `fs`, `path`).
   - Validate payload: normalized lowercase email, optional `featureSuggestion` (max 300 chars), optional `source` (`'hero' | 'cta'`), and hidden `website` honeypot field (silently return 200 if filled).
   - Verify Cloudflare Turnstile token via `POST https://challenges.cloudflare.com/turnstile/v0/siteverify` using `process.env.TURNSTILE_SECRET_KEY`.
   - Insert record into Supabase `public.waitlist` using `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`.
   - Graceful duplicate handling: Catch duplicate error (`23505` / HTTP 409) and respond with friendly `"You're already on the waitlist!"`.
   - DB-First + Non-Blocking Resend: Dispatch dual emails inside an isolated `try/catch` calling `POST https://api.resend.com/emails` with `RESEND_API_KEY`:
     1. User confirmation welcome email.
     2. Instant founder notification to `purneshwar.dev@gmail.com`.
   - Never leak stack traces, env vars, or raw database errors.
2. Wire Client Waitlist Forms (`src/components/hero-section.tsx` & `src/components/cta-section.tsx`):
   - Turnstile verification widget integration (matching Light/Dark theme, graceful fallback if key omitted).
   - Hidden honeypot input, loading state, duplicate-email handling, and clear feedback.
   - Zero hardcoded credentials or tokens in client code.

### Verification & Security Gate (Tier 1):
- Submitting an email writes a valid row to Supabase `waitlist` table.
- Turnstile blocks automated bot requests.
- Duplicate submission returns friendly status without database error.
- Resend failure never blocks or drops user waitlist registration.
- Run `/cc-skill-security-review`, `/cloudflare-security-audit`, `/find-bugs`, and secret scan across `src/`.
- Verify `npx tsc --noEmit` and `npm run build` exit 0.
```

---

## Prompt 5.5: Waitlist Polish, Brevo Auto-Fallback & Interaction-Only Turnstile

```markdown
/nextjs-on-cloudflare /brevo-automation /cloudflare-security-audit /verification-before-completion

You are implementing Prompt 5.5 (Polish & Auto-Fallback) for ValidatorVc following @docs/02_TRD_TECH_ARCHITECTURE.md.

### Task Objectives:
1. Primary + Auto-Fallback Transactional Email Engine (`src/app/api/waitlist/route.ts`):
   - Primary: Resend API (`POST https://api.resend.com/emails`) for user confirmation and founder alert.
   - Automatic Fallback: Brevo REST API (`POST https://api.brevo.com/v3/smtp/email`) when Resend returns non-2xx (such as sandbox 422 on unverified domains or rate limits) or errors out.
   - 100% Cloudflare Edge compatible (`fetch()` based, zero Node-only libraries).
   - Log provider success (`resend` vs `brevo-fallback`) without exposing API keys or secrets.
   - Supabase insert remains first and email dispatch remains strictly non-blocking.
2. Interaction-Only Turnstile (`src/components/turnstile-widget.tsx`):
   - Configure `appearance: "interaction-only"` so frictionless human visitors experience zero UI clutter or verification box below the input.
   - Collapse container completely (`empty:hidden`) to eliminate extra vertical spacing.
   - Strict server-side `/siteverify` remains active and required.
3. Preloader Session-Aware Instant Reveal (<200ms):
   - In `src/components/preloader.tsx` and `src/components/hero-section.tsx`, immediately dispatch `preloaderComplete` when `validatorvc_preloader_seen` is present in `sessionStorage`.
   - Prevent the ~1.5s dark "VALIDATE" reload flash by ensuring Hero copy, Yashi canvas, and CTA reveal immediately (~200ms) with zero delay.

### Verification & Security Gate (Tier 1):
- Resend sandbox failure automatically triggers Brevo fallback.
- Waitlist signup succeeds with 200 OK regardless of email delivery state.
- Turnstile remains hidden for normal visitors without empty gaps.
- Page reload renders Hero immediately without dark text flashes.
- `npm run build` passes with zero errors.
```

---

## Prompt 6: Cloudflare Pages Production Readiness, Security Gate & Deploy Prep (Strictly ZERO Vercel)

```markdown
/cloudflare-pages /workers-best-practices /nextjs-on-cloudflare /cloudflare-security-audit /verification-before-completion

You are completing Step 6 of Phase 1 for ValidatorVc following @docs/02_TRD_TECH_ARCHITECTURE.md and @docs/05_FREE_TIER_LIMITS_AND_SCALING.md.

### Task Objectives:
1. Cloudflare Pages / Workers Production Build Pipeline (Strictly ZERO Vercel):
   - Standardized on OpenNext Cloudflare (`@opennextjs/cloudflare` + `wrangler.jsonc`) for Next.js 15 App Router.
   - Build Command: `npx @opennextjs/cloudflare build` (or `npm run build:cloudflare`).
   - Output Directory: `.open-next`.
   - Workerd runtime flag: `nodejs_compat`, compatibility date: `2025-02-15`.
   - Verified local build exit code `0` with all routes (`/`, `/_not-found`, `/api/waitlist`) bundled cleanly.
2. Required Production Environment Variables (Cloudflare Dashboard):
   - Public: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `NEXT_PUBLIC_ASSET_BASE_URL`.
   - Secrets: `SUPABASE_SERVICE_ROLE_KEY`, `TURNSTILE_SECRET_KEY`, `RESEND_API_KEY`, `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`.
3. Tier-2 Security Gate & Automation Workflows:
   - Automated Security & CI Gate (`.github/workflows/security-ci.yml`) for continuous JS/TS type safety (`npx tsc --noEmit`), production vulnerability auditing (`npm audit --omit=dev --audit-level=high`), and secret pattern detection on push/PR (100% free and private-repo compatible without requiring GitHub Advanced Security).
   - Supabase Keep-Alive automation (`.github/workflows/supabase-keepalive.yml`) executing every 3 days (`cron: "0 0 */3 * *"`) via PostgREST metadata ping to prevent 7-day auto-pause on Supabase Free Tier.
   - Full repository secret scan guaranteeing 0 API keys or `.env.local` files tracked in Git.

### Verification & Security Gate (Tier 2):
- `npx @opennextjs/cloudflare build` passes locally with exit code 0.
- `npx tsc --noEmit` passes with 0 errors.
- `npm audit --omit=dev --audit-level=high` passes with 0 vulnerabilities.
- Security & CI workflow committed and syntax-checked.
- Supabase keepalive cron workflow committed and syntax-checked.
- Zero secrets or sensitive keys leaked in Git history or tracked files.
```
