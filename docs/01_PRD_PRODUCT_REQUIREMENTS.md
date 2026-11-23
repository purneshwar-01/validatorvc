# Product Requirements Document (PRD) — ValidatorVc

**Document Status:** Approved & Locked  
**Project:** ValidatorVc (`validatorvc.com`)  
**Target Users:** First-time founders, indie hackers, serial entrepreneurs, VC analysts, and product builders seeking rigorous, data-backed venture validation.  
**Tone & Positioning:** Empirical, sharp, venture-literate, transparent. Zero generic AI hype, zero purple gradient clichés.

---

## 1. Product Vision & Positioning Architecture

### The Problem
- **The Building Trap:** 90% of startups fail because they build something nobody wants or enter saturated markets where incumbents have insurmountable distribution advantages.
- **Biased Validation:** Founders ask friends or family who offer polite, uncritical affirmation, or ask generic ChatGPT chatbots that hallucinate enthusiastic approval for fatally flawed ideas.
- **Validation Friction:** Conducting genuine market research requires manually browsing Crunchbase, PitchBook, G2, Reddit, Product Hunt, Patent offices, and SEC filings—a grueling 40+ hour workflow.

### The Solution: ValidatorVc
ValidatorVc acts as a tireless, data-driven AI venture capitalist and market intelligence partner. In under 60 seconds, it audits an idea across **100+ live databases**, maps stealth and legacy competitors, quantifies TAM/SAM, identifies customer pain points, stress-tests unit economics, and provides a clear, quantitative **Venture Viability Score (0–100)**.

### Brand Mascot & AI Partner: "Yashi"
Yashi is an interactive, photorealistic anime 3D partner loaded from `public/models/character.vrm`. She greets founders, guides them through the product narrative, stands by their side as an attentive co-pilot, and grills their pitch with venture-grade scrutiny.

---

## 2. User Personas & Core Journeys

```mermaid
journey
    title Founder Validation Journey
    section Discovery
      Lands on ValidatorVc: 5: Founder
      Sees 2.9s Logo Preloader: 4: Founder
      Witnesses Yashi Walk In & Wave: 5: Founder
    section Engagement
      Scrolls page & sees Yashi dock as sidekick: 5: Founder
      Tests 1-line Idea Mini-Sandbox: 5: Founder
      Inspects 100+ Source Scraping Lanes: 4: Founder
    section Conversion
      Opens Waitlist Modal: 5: Founder
      Submits Email + Feature Wish: 5: Founder
      Receives Turnstile-verified confirmation: 5: Founder
```

### Persona A: "The Solo Indie Hacker" (Rohan)
- **Profile:** Full-stack engineer who can build an MVP in 3 days, but frequently builds tools into zero-TAM or dominated markets.
- **Goal:** Know within 2 minutes if someone already built this, what they charge, and why users complain about them.
- **Key Touchpoint:** The 100+ Site Scraping Showcase and Unit Economics Reality Check.

### Persona B: "The First-Time Pitching Founder" (Sarah)
- **Profile:** Domain expert entering tech, prepping for YC / Angel investor meetings.
- **Goal:** Prepare for hard investor questions without paying $5,000 to consultants.
- **Key Touchpoint:** Live Voice Pitch session with Yashi in "Venture Stress-Test Mode".

### Persona C: "The Seed-Stage Angel / VC Scout" (Alex)
- **Profile:** Reviews 50 pitch decks weekly, needs instant signal on competitor density and defensibility.
- **Goal:** Paste a 1-line concept and get an objective 15-page "Startup Audit" report.

---

## 3. Landing Page Section-by-Section Functional Specifications (Phase 1)

### Section 0: Fullscreen Preloader Overlay
- **Asset:** `public/brand/logo-intro.mp4`.
- **Duration:** Exactly 2.9 seconds.
- **Behavior:**
  - Auto-plays unmuted or muted based on browser autoplay policy (`playsinline`, `muted`, `autoplay`).
  - Darkened background overlay (`#09090B`) prevents flash of unstyled content (FOUC).
  - Background loader streams `character.vrm`, `Walking.fbx`, and `Waving.fbx`.
  - On video `ended` event or user interaction (Esc / Click "Skip"):
    - CSS opacity fades from 1 to 0 over 600ms with `pointer-events: none`.
    - Main container becomes interactive; triggers Yashi entrance sequence.

### Section 1: Global Sticky Navigation Bar
- **Positioning:** Fixed header at `top: 0`, full width, height `64px`, `z-index: 100`.
- **Styling:** Glassmorphism (`backdrop-blur-md bg-background/80 border-b border-border`).
- **Components:**
  - **Left:** Logo image from `public/brand/logo-static.jpg` wrapped in a protective dark-mode badge (`border border-border/40 bg-surface/80 rounded-lg p-1 w-9 h-9 flex items-center justify-center overflow-hidden`) to eliminate harsh white rectangular contrast, paired with brand text `ValidatorVc` and subtle `v1.0-beta` pill.
  - **Center:** Desktop navigation anchor links: `Social Proof`, `Problem`, `Solution`, `How It Works`, `FAQ`. All section targets (`#social-proof`, `#problem`, `#solution`, `#how-it-works`, `#faq`, `#waitlist`) implement `scroll-mt-24` to guarantee headings never land clipped underneath the floating 64px Navbar pill.
  - **Right:**
    - Primary Button: `Join Waitlist ->` (`variant="default"`, cobalt background `#2563EB`).
    - *Theme Control Decoupling:* The theme toggle is decoupled from the navbar pill and rendered independently at the top-right corner of the website via the Kokonut UI Ceiling Pull Cord (`TopCornerLamp` using `@kokonutui/pull-cord`, scaled `0.42`–`0.56`), keeping the navbar compact and uncluttered. Pinned at `z-50` with clearance (`right-2 sm:right-4 md:right-6 lg:right-8`) above the Hero right-side canvas.

### Section 2: Tight `100vh` Hero Framing & Transparent Yashi Presentation (`scroll = 0`)
- **Tight `100vh` Hero Framing & Full-Bleed Top Anchoring (`scroll = 0`):**
  - Compact top padding below the floating Navbar (`pt-16 sm:pt-20 pb-4`) engineered so the complete Hero hierarchy (H1 headline, subheadline, 3 value-prop badges, Waitlist input form, and trust micro-copy) fits comfortably within `100vh` across all desktop and mobile viewports with zero vertical clipping or wasted dead space.
  - **Larger Full-Bleed Yashi Touching Top Edge (`scroll = 0`):** On `scroll = 0` (frames `1..22`), Yashi is scaled ~15–20% larger in the right column, anchored right up to the top edge of the viewport (`top-0`, positioned behind the `z-50` floating Navbar) so her top hair edge touches the top of the screen seamlessly with zero floating gap or visible flat cut-off. As frames advance past frame 22 into frames `23..36`, the framing smoothly interpolates into full-laptop framing.
  - **Zero Fast-Scroll Bleed & Explicit Stacking:** Pinned Hero outer container features an explicit opaque background (`bg-[#FAFAFA] dark:bg-[#09090B]`) and `z-20` stacking with `pinSpacing: true` so the `Startup Audit` section below can never bleed or overlap behind Yashi even during fast reverse scrolling.
  - **Atmospheric Background & Dot Field Halftone Membrane:**
    - Background layer features **Kokonut UI Dot Field** (`@kokonutui/dot-field` in `src/components/kokonutui/dot-field.tsx`), rendered behind the hero content and canvas stage (`absolute inset-0 w-full h-full pointer-events-auto z-0`).
    - Halftone membrane responds dynamically to cursor movements and clicks (spring damping, ripple waves, and shockwaves), with subtle opacity and radial masking (`maskImage`) ensuring zero distraction or contrast degradation for text readability. Tracks window pointermove for full-width responsiveness.
    - **Hero 3D Depth Sandwich:** Giant bold display word (`"VALIDATE"`) layered at `z-0` behind transparent Yashi `<canvas>` (`z-10`) with realistic soft studio drop-shadow and subtle scroll parallax, creating deep spatial layers while keeping Hero copy (`z-20`) and the `1.png..41.png` Pinned Laptop Portal Zoom 100% smooth.
  - Below-the-fold sections (`Startup Audit`, `Sticky Cards`) remain completely hidden below the pin spacer until the Laptop Portal zoom completes — zero text bleed or overlap.
- **Copy Structure:**
  - Headline (H1): "Validate Your Startup In 60 Seconds Across 100+ Live Databases."
  - Subheadline: "Without wasting 6 months building something nobody wants. Get cold, empirical market truth stress-tested across 100+ live databases before writing code."
  - Value Prop Badges: 100+ Live Data Feeds, Venture Viability Audit, Zero Hallucinations.
  - Hero CTA Cluster: Monospace email input, high-contrast Waitlist button, and trusted founder metrics.
- **True Alpha-Transparent Canvas:**
  - Uses true alpha-transparent PNG sequence (`public/brand/yashi-frames/1.png`..`41.png`).
  - Standard transparent HTML5 `<canvas>` rendering (`ctx.clearRect` on every frame draw, `devicePixelRatio` clamped at `Math.min(window.devicePixelRatio, 2)`).
  - Absolutely zero `mix-blend-multiply`, `rembg`, or blending hacks.

### Section 3: Single Unified GSAP ScrollTrigger Portal Choreography & In-Laptop Preview
- **Single Unified GSAP Timeline (`pin: true`, `pinSpacing: true`, `anticipatePin: 1`, `scrub: 0.35`, `end: "+=2200"`):**
  - Managed by a single, non-competing GSAP ScrollTrigger timeline on the `100vh` Hero section (`overflow-hidden`, `bg-[#FAFAFA] dark:bg-[#09090B]`, `z-20`).
  - Zero vertical translation or padding shifts on the Hero wrapper itself throughout the pin, ensuring the Hero stays 100% frozen vertically without initial-scroll wobble (`hichik-hichik`).
  - **Stage 1 (0% → 55% scroll — Pinned Scrubbing & Copy Fade):**
    - The Hero stays strictly pinned in place while the page does NOT scroll down.
    - Left Hero copy fades out smoothly (`opacity: 1 → 0`, `y: 0 → -28px`).
    - `YashiScrollCanvas` scrubs transparent frames `1.png`..`22.png` and smoothly translates toward the horizontal center while interpolating framing.
  - **Stage 2 (45% → 100% scroll — Centered In-Laptop Preview & Non-Clipping Portal Zoom):**
    - The portal preview container is rendered at full normal layout size (`w-full max-w-5xl mx-auto`).
    - **Dead-Center In-Laptop Locking (frames `30..41` / mid-zoom 55%–80%):** The `Autonomous B2B Workflow Agent` preview card's position and scale (`scale: ~0.28–0.33`, `borderRadius: 12px`, `overflow: hidden`) are locked dead-center strictly inside the black laptop screen rectangle (never overhanging the bezel edges or keyboard), then smoothly expands to **exact `scale: 1.0`** (NEVER > 1.0) centered in the viewport at 95%–100% progress.
    - Every heading, metric (`92%`, `78%`, `Low`, `84/100`), and card edge fits 100% crisply inside the viewport with zero horizontal overflow or edge clipping.
    - **Opaque Surface & Ghosting Elimination:** The in-laptop preview card is 100% opaque (`bg-white dark:bg-[#111114]`, zero transparency). The underlying laptop canvas fades out (`opacity: 1 → 0`) in the final 15% of the zoom (progress 0.85 → 1.0) so Yashi's face never ghosts behind the preview text.
  - **Stage 3 (Clean Smooth Unpin & Bidirectional Reversibility):**
    - The final 10% of the Hero pin transitions smoothly into the `Startup Audit` section with zero abrupt jump.
    - Reverse scrolling smoothly shrinks back out of the laptop screen and restores Frame 1 with zero layout jitter.
- **Sidekick Timing & Navigation Guarantees:**
  - `YashiSidekickPill` stays strictly hidden (`opacity-0 pointer-events-none`) throughout the entire Hero pin (`scrollY <= 2200px`) and only appears AFTER the Hero unpins into the lower sections.
  - Navbar (`z-50`) and `TopCornerLamp` (`z-50`) remain clickable at all times.
  - Navbar anchor links (`#how-it-works`, `#sources`, `#preview`, `#faq`) scroll smoothly past the GSAP pin spacer.
  - Full lifecycle cleanup with `ctx.revert()` on component unmount.
  - When `prefers-reduced-motion: reduce` is active, pinning and zooming are bypassed, presenting static frame `1.png` with standard linear scrolling.

### Step 1: Hero (100vh Pinned Laptop Portal)
- **Framing & Visuals:**
  - Full-viewport pinned 100vh canvas (`bg-[#FAFAFA] dark:bg-[#09090B]`, `pin: true`).
  - Native alpha-transparent 41-frame sequence (`public/brand/yashi-frames/1.png`..`41.png`) loaded dynamically into an HTML5 canvas.
  - Interactive background halftone membrane via `@kokonutui/dot-field` responding to cursor motion and shockwaves across full window width.
  - Hero 3D Depth Sandwich with giant background watermark (`"VALIDATE"`) on the right half behind Yashi's upper shoulders/head, character canvas at `z-10`, and foreground text at `z-20`.
  - In-laptop preview card locked to frames 30..41, scaling cleanly to 1.0 at viewport center with zero bottom gap, upgraded with Swiss `font-sans` typography and hover-scrubbable `MetricCard`-style sparkline + viability gauge.
- **Copy Structure:**
  - Headline (H1): "Validate Your Startup In 60 Seconds." Enhanced with `Instrument Serif` italic accent for editorial elegance.
  - Subheadline: "Without wasting 6 months building something nobody wants. Get cold, empirical market truth stress-tested across 100+ live databases before writing code."
  - **Inline Editorial Trust Strip:** Sleek borderless trust strip separated by subtle 1px dividers ("100+ Live Databases Queried" · "Venture Viability Audit" · "Zero Sycophantic Hallucinations"), replacing generic rounded pill boxes.
  - CTA Cluster: High-contrast waitlist input + Join Waitlist trigger + verified founder proof badges.

### Step 2: Social Proof (Founder Proof Cards & Velocity-Accelerated SVG Brand Marquee) (`#social-proof`)
- **Placement:** Positioned immediately following the Hero pin release so visitors anchor trust within the first 5 seconds. Differentiated cleanly from the Problem section by focusing on founder turnaround stories and outcome receipts.
- **Founder Proof Metrics (with `@kokonutui/metric-card` micro-sparklines):**
  - Card 1: **$140,000 Saved** — Direct YC competitor detected before 4-month build phase, equipped with capital burn trajectory sparkline.
  - Card 2: **6 Months Runway Saved** — Uncovered saturated CAC/LTV dynamics; guided profitable pivot before shipping code, equipped with runway velocity sparkline.
  - Card 3: **100% IP & Idea Confidentiality** — Automated patent & prior-art check with zero model training on submissions, equipped with IP defense index sparkline.
  - Removed generic `"20"` blue square icons in favor of clean outcome sparklines and sharp editorial quote typography.
- **Scroll-Velocity Accelerated SVG Brand Marquee:**
  - Crisp inline monochrome SVG logos (`Y Combinator`, `Sequoia`, `a16z`, `GitHub`, `Reddit`, `Crunchbase`, `Product Hunt`, `Stripe`, `SEC`, `USPTO`).
  - Velocity-boosted animation via Framer Motion `useVelocity`: marquee dynamically accelerates during fast scrolling and settles gracefully to calm 50s/55s base speed, pausing on hover.

### Step 3: Problem Statement (The Brutal Cost of Building in the Dark) (`#problem`)
- **Scroll-Scrubbed Word-by-Word Statement:** Precedes the problem cards with an editorial thesis statement that illuminates word-by-word on scroll from low opacity to full contrast.
- **`clip-path` Curtain Wipe Reveals:** The 3 Problem Trap cards reveal via smooth GPU-only `clip-path` curtain wipes on scroll.
- **Custom Visual Meter Bars:** Removed generic red circle icons. Each problem card features an authoritative visual telemetry meter:
  - Card 1: **Market Saturation Bar** (showing red-ocean incumbent clustering).
  - Card 2: **6-Month Burn Meter** (visualizing capital decay without empirical validation).
  - Card 3: **AI Sycophancy vs Reality Meter** (contrasting generic praise vs cold database truth).
- **Key Pain Architecture:**
  - **The Sunk Capital Trap ($100k+):** The average pre-seed founder burns $80,000–$150,000 and 6–9 months building MVPs before discovering 3 funded competitors already dominate the space.
  - **Polite Confirmation Bias (0 Signal):** Friends, family, and sycophantic chatbots give enthusiastic, empty encouragement instead of empirical unit-economic reality.
  - **Opportunity Cost (6–9 Mos):** Thorough competitive intelligence across patents, reviews, regulatory filings, and user sentiment takes 40+ grueling manual hours.

### Step 4: Solution / Value (Startup Audit 3D Tilt Preview, Interactive PageFlip Dossier, X-Ray Wipe Slider & Activity Rings) (`#solution`)
- **Part A: 15-Page "Startup Audit" 3D Tilt Report Preview & Flippable Dossier:**
  - Visual demonstration of the comprehensive venture intelligence report with Mercury-style 3D tilt responding to mouse coordinates.
  - **Interactive `@kokonutui/page-flip` Dossier:** Let founders click or drag to flip through a 6-page interactive "Sample 15-Page Startup Audit" dossier:
    - Page 1: Cover & Venture Thesis Identification.
    - Page 2: Composite Viability Scorecard (84/100) & Market Risk Index.
    - Page 3: Real-Time Competitor Radar (Crunchbase & PitchBook cluster).
    - Page 4: CAC/LTV & Unit Economics Breakdown.
    - Page 5: USPTO Patent Infringement & Regulatory Clearance.
    - Page 6: Executive Go/No-Go Verdict & Pivot Roadmaps.
- **Part B: Interactive Before/After X-Ray Wipe Slider (Swiss Typography Upgrade):**
  - Side-by-side interactive wipe slider demonstrating generic AI hype vs ValidatorVc's cold empirical audit receipts.
  - Left side styled as a clean conversational AI chat bubble (polite hallucination); right side styled as a crisp Swiss-typography Audit Dossier with clean typography (zero raw monospace clutter).
- **Part C: Interactive Validation Sandbox & `@kokonutui/apple-activity-card` Rings:**
  - 4 clickable curated presets + 1-line query sandbox.
  - Parametric sliders (TAM, Competition Density, Pricing Power) wired directly to **`@kokonutui/apple-activity-card` concentric animated rings**:
    - Ring 1 (Cyan): **Market Demand / TAM**.
    - Ring 2 (Emerald): **Competitive Moat / IP Defensibility**.
    - Ring 3 (Violet): **Unit Economics / CAC:LTV Ratio**.
  - As sliders adjust, all 3 concentric rings animate smoothly with live telemetry.

### Step 5: How It Works (3 Sticky Stacked Cards) (`#how-it-works`)
- **Interactive Stacking Behavior:** 3 progressive stacked cards that pin and stack with dynamic sticky top offsets (`calc(5rem + idx * 1.5rem)`):
  - **Step 01: Thesis Stress-Test:** Unfiltered validation of unit economics with real-time risk distribution bar.
  - **Step 02: 100+ Live Database Scrapers:** Parallel query execution across Crunchbase, SEC EDGAR, Reddit, GitHub, G2, and patent repositories with live streaming query chips.
  - **Step 03: VC-Ready Scorecard:** Empirical 0–100 composite Venture Viability Score powered by concentric Activity Rings and actionable go/no-go recommendations.

### Step 6: FAQs (Interactive Accordion) (`#faq`)
- 6 accessible disclosure items (`shadcn/ui Accordion` with full keyboard ARIA):
  1. *How does ValidatorVc search 100+ databases in 60 seconds?*
  2. *Will my startup idea remain private and confidential?* (Protected by row-level database security; never used for model training).
  3. *How is this different from asking ChatGPT or Claude directly?* (Empirical data feeds vs. polite sycophantic hallucination).
  4. *What is Yashi and what is her role?* (Interactive AI venture partner providing objective diligence).
  5. *Is ValidatorVc completely free during beta?* (100% free early access for waitlist founders).
  6. *When does Phase 2 launch for waitlist members?*

### Step 7: Final Benefit-Driven CTA & Minimalist Footer (`#waitlist`)
- **Closing Headline:** "Don't Waste 6 Months on the Wrong Idea. Validate in 60 Seconds."
- **Architectural Framing:** Clean card framing without `"Phase 1 Private Beta"` filler pill or repetitive bottom pills; clean inline trust caption ("Instant priority queue access · Zero spam guaranteed").
- **Waitlist Action:** Embedded email input form triggering instant Supabase priority queue registration with Turnstile bot protection.
- **Footer Hierarchy:**
  - Left: Logo with protective dark-mode badge, copyright © 2026 ValidatorVc, founder contact (`purneshwar.dev@gmail.com`).
  - Center: Terms of Service, Privacy Policy, Security Disclosure, Status Page.
  - Right: Live uptime indicator pill (`● All Systems Operational`).

---

## 4. Waitlist Modal & Conversion Flow

```mermaid
sequenceDiagram
    autonumber
    actor User as Founder
    participant Modal as Waitlist Modal
    participant Turnstile as Cloudflare Turnstile
    participant Edge as Next.js Route / Worker
    participant DB as Supabase PostgreSQL

    User->>Modal: Clicks "Join Waitlist"
    Modal->>User: Displays Email Input + Feature Wishlist
    Modal->>Turnstile: Mounts invisible challenge
    User->>Modal: Submits Email & Feedback
    Turnstile->>Modal: Emits verification token
    Modal->>Edge: POST /api/waitlist {email, feedback, token}
    Edge->>Turnstile: Validates token with Cloudflare secret
    Turnstile-->>Edge: Token Valid (Success)
    Edge->>DB: INSERT INTO public.waitlist (email, feature_suggestion)
    DB-->>Edge: 201 Created (or 409 Duplicate)
    Edge-->>Modal: JSON {success: true, message: "Welcome to the waitlist!"}
    Modal->>User: Renders checkmark toast & queue status
```

### Functional Requirements
1. **Input Validation:** Client-side email format regex + server-side Zod validation.
2. **Bot Prevention:** Cloudflare Turnstile widget configured in managed/invisible mode.
3. **Database Insertion:** Upsert into `waitlist` table. Duplicate emails gracefully return "You're already on the priority list!" without throwing error alerts.
4. **Error Handling:** Network timeouts or database rate-limits show friendly, human guidance.

---

## 5. Non-Functional Requirements & Performance Guardrails

| Metric | Target | Verification Method |
| :--- | :--- | :--- |
| **Lighthouse Performance** | **>= 95** | Chrome DevTools Lighthouse audit |
| **Largest Contentful Paint (LCP)** | **< 1.2 seconds** | Web Vitals field measurement |
| **Cumulative Layout Shift (CLS)** | **0.000** | Strict dimension reservations on 3D canvas and preloader |
| **Interaction to Next Paint (INP)** | **< 80 ms** | React 19 concurrent transitions and RAF throttling |
| **First Input Delay (FID)** | **< 50 ms** | Edge-rendered HTML shell |
| **3D Framerate** | **60 FPS** (fallback if < 20 FPS) | `r3f-perf` / WebGL render loop monitor |
| **Accessibility Standard** | **WCAG 2.2 AA / AAA** | Contrast ratios >= 4.5:1 (normal) and 7:1 (large text) |
| **Asset Delivery Cost** | **$0.00 Egress** | Cloudflare R2 + aggressive client caching |

---

## 6. Installed Workspace Skills & UI Ecosystem

- **Kokonut UI Registry (`@kokonutui`):**
  - Integrated via `components.json` with registry endpoint `https://kokonutui.com/r/{name}.json`.
  - Installed primitives:
    - `@kokonutui/background-paths`: Ambient kinetic contour paths in `src/components/reactive-background.tsx`.
    - `@kokonutui/pull-cord`: Tactile SVG hanging pull-cord lamp in `src/components/top-corner-lamp.tsx` managing global theme state.
    - `@kokonutui/dot-field`: Interactive halftone membrane with shockwave physics in `src/components/kokonutui/dot-field.tsx` layered into the Hero background.
- **Specialized Workspace Skills:**
  - `scroll-world` (`.agents/skills/scroll-world/SKILL.md`): Advanced scroll-driven spatial choreographies, depth pacing, and section reveal mechanics.
  - `hallmark` (`.agents/skills/hallmark/SKILL.md`): Expressive, crafted editorial layout principles and non-generated design floor.
  - `better-typography` (`.agents/skills/better-typography/SKILL.md`): Type scale, tight tracking, unitless line-height, tabular numerals, and measure discipline.
  - `unslop` (`.agents/skills/unslop/SKILL.md`): Eradication of generic AI clichés, robotic cadence, and superficial filler.
  - UI & security audit skill suites adhering to `AGENTS.md` verification gates.

---

## 7. Editorial Display Typography & Copy Standards
- **Expressive Font Pairing (`next/font/google`):**
  - **Headings & Display:** `Bricolage Grotesque` (bold weights `700`, `800`, expressive geometric grotesk styling, tight tracking `-0.02em` to `-0.03em`, unitless line-height `1.1`–`1.2`).
  - **Body & Captions:** `Plus Jakarta Sans` (weights `400`, `500`, `600`, clean readability, relaxed line-height `1.5`–`1.6`, untracked).
  - **Telemetry & Metrics:** `JetBrains Mono` (`font-variant-numeric: tabular-nums` for viability scores, timers, and quantitative metrics).
- **Copy Standard (Zero-Slop Rule):**
  - Complete ban on "roast" / "roasting". All positioning uses empirical, high-trust venture terminology: "Validate", "Stress-Test", "Market Audit", "Risk Check".
  - Audited with `unslop` and `hallmark` floor rules: zero purple gradients, zero invented statistics, zero decorative status dot spam.
