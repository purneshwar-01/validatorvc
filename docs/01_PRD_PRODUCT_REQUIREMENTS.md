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
- **Key Touchpoint:** Live Voice Pitch session with Yashi in "Brutal Roast Mode".

### Persona C: "The Seed-Stage Angel / VC Scout" (Alex)
- **Profile:** Reviews 50 pitch decks weekly, needs instant signal on competitor density and defensibility.
- **Goal:** Paste a 1-line concept and get an objective 15-page "Startup Kundali" report.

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
  - **Center:** Desktop navigation anchor links: `How it Works`, `100+ Sources`, `Audit Preview`, `FAQ`. All section targets (`#how-it-works`, `#sources`, `#preview`, `#faq`, `#waitlist`) implement `scroll-mt-24` to guarantee headings never land clipped underneath the floating 64px Navbar pill.
  - **Right:**
    - Primary Button: `Join Waitlist ->` (`variant="default"`, cobalt background `#2563EB`).
    - *Theme Control Decoupling:* The theme toggle is decoupled from the navbar pill and rendered independently at the top-right corner of the website via the Kokonut UI Ceiling Pull Cord (`TopCornerLamp` using `@kokonutui/pull-cord`, scaled `0.42`–`0.56`), keeping the navbar compact and uncluttered. Pinned at `z-50` with clearance (`right-2 sm:right-4 md:right-6 lg:right-8`) above the Hero right-side canvas.

### Section 2: Tight `100vh` Hero Framing & Transparent Yashi Presentation (`scroll = 0`)
- **Tight `100vh` Hero Framing & Full-Bleed Top Anchoring (`scroll = 0`):**
  - Compact top padding below the floating Navbar (`pt-16 sm:pt-20 pb-4`) engineered so the complete Hero hierarchy (H1 headline, subheadline, 3 value-prop badges, Waitlist input form, and trust micro-copy) fits comfortably within `100vh` across all desktop and mobile viewports with zero vertical clipping or wasted dead space.
  - **Larger Full-Bleed Yashi Touching Top Edge (`scroll = 0`):** On `scroll = 0` (frames `1..22`), Yashi is scaled ~15–20% larger in the right column, anchored right up to the top edge of the viewport (`top-0`, positioned behind the `z-50` floating Navbar) so her top hair edge touches the top of the screen seamlessly with zero floating gap or visible flat cut-off. As frames advance past frame 22 into frames `23..36`, the framing smoothly interpolates into full-laptop framing.
  - **Zero Fast-Scroll Bleed & Explicit Stacking:** Pinned Hero outer container features an explicit opaque background (`bg-[#FAFAFA] dark:bg-[#09090B]`) and `z-20` stacking with `pinSpacing: true` so the `Startup Kundali` section below can never bleed or overlap behind Yashi even during fast reverse scrolling.
  - **Atmospheric Background & Dot Field Halftone Membrane:**
    - Background layer features **Kokonut UI Dot Field** (`@kokonutui/dot-field` in `src/components/kokonutui/dot-field.tsx`), rendered behind the hero content and canvas stage (`absolute inset-0 w-full h-full pointer-events-auto z-0`).
    - Halftone membrane responds dynamically to cursor movements and clicks (spring damping, ripple waves, and shockwaves), with subtle opacity and radial masking (`maskImage`) ensuring zero distraction or contrast degradation for text readability.
    - Zero card borders, zero bounding boxes, zero box shadows, zero background tints, zero `"Yashi • Active Partner"` badge, and zero `"Scroll to scrub"` caption.
  - Below-the-fold sections (`Startup Kundali`, `Sticky Cards`) remain completely hidden below the pin spacer until the Laptop Portal zoom completes — zero text bleed or overlap.
- **Copy Structure:**
  - Headline (H1): "Stop Building In The Dark. Validate Your Startup In 60 Seconds Across 100+ Live Databases."
  - Subheadline: "Stop wasting 6 months writing code for an idea that has 20 funded competitors or zero paying customers. Get cold, empirical market truth before you ship."
  - Value Prop Badges: SEC & Crunchbase Feeds, Unfiltered Roast Mode, Zero Hallucinations.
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
    - The final 10% of the Hero pin transitions smoothly into the `Startup Kundali` section with zero abrupt jump.
    - Reverse scrolling smoothly shrinks back out of the laptop screen and restores Frame 1 with zero layout jitter.
- **Sidekick Timing & Navigation Guarantees:**
  - `YashiSidekickPill` stays strictly hidden (`opacity-0 pointer-events-none`) throughout the entire Hero pin (`scrollY <= 2200px`) and only appears AFTER the Hero unpins into the lower sections.
  - Navbar (`z-50`) and `TopCornerLamp` (`z-50`) remain clickable at all times.
  - Navbar anchor links (`#how-it-works`, `#sources`, `#preview`, `#faq`) scroll smoothly past the GSAP pin spacer.
  - Full lifecycle cleanup with `ctx.revert()` on component unmount.
  - When `prefers-reduced-motion: reduce` is active, pinning and zooming are bypassed, presenting static frame `1.png` with standard linear scrolling.

### Section 4: Mercury-Style 3D Tilt-to-Flat Product Preview
- **Concept:** Visual demonstration of the comprehensive ValidatorVc report.
- **Interaction:**
  - Default perspective: Floating tilted dashboard card (`perspective: 1200px, rotateX: 12deg, rotateY: -8deg`).
  - Mouse Move: Reacts dynamically to mouse coordinates with smooth spring dampening.
  - Hover / Click: Flattens to 2D view (`rotateX: 0deg, rotateY: 0deg, scale: 1.02`) allowing pixel-perfect inspection of report sections.
- **Report Content Displayed in Mockup:**
  - Venture Viability Score: `84/100` (High Potential).
  - Competitor Radar: 7 Competitors found (2 stealth YC companies, 3 bootstrapped, 2 enterprise).
  - Customer Pain Point Analysis: Top 3 user complaints from Reddit and G2.
  - Recommended Pricing Tier: `$29/month self-serve B2B`.

### Section 5: BookifyReach Sticky Stacked Cards (Steps 01, 02, 03) & Transparent Mascot Edge-Peeks
- **Interactive Stacking Behavior:** 3 progressive stacked cards that pin and stack with dynamic sticky top offsets (`calc(5rem + idx * 1.5rem)`).
  - **Step 01: Brutal Roast Mode** (Unfiltered stress-testing of unit economics, CAC/LTV, and post-mortems of 10,000+ failures).
  - **Step 02: Live Database Scrapers** (100+ live databases in parallel—Crunchbase, SEC EDGAR, Reddit, GitHub, G2). Mini badge styled with `whitespace-nowrap px-3 py-1` ensuring zero text clipping across mobile screens.
  - **Step 03: VC-Ready Verdict Scorecard** (Empirical 0–100 composite Venture Viability Score and risk radar).
- **Yashi Mascot Edge-Peeks (`public/brand/yashi-peek.png`):**
  - High-craft transparent mascot illustration `public/brand/yashi-peek.png` peeking dynamically from the top-right / side boundary of the active card.
  - Managed with Framer Motion GPU-only transitions (`transform: translateX`, `opacity`), keeping animation off the main thread (Emil Kowalski craft standard).
  - Non-blocking (`pointer-events-none`), scaled responsively (`w-24 sm:w-32 lg:w-36`), positioned cleanly so it complements card data without obstructing text or metrics on smaller viewports.

### Section 6: Raycast-Style 1-Line Idea Mini-Sandbox & Reactive Yashi Faces
- **Input Field:** Keyboard-friendly monospace input with blinking prompt cursor: `validatorvc > |`
- **Pre-populated Example Pills:**
  - "Stripe for drone deliveries"
  - "AI legal assistant for California tenant law"
  - "Figma for sound engineers"
  - "Automated SOC2 for Supabase"
- **Interactive Execution:** Typing or clicking an example pill renders an instant client-side simulated audit preview card with simulated telemetry in 0.3s, proving value before requesting email.
- **Score-Reactive Yashi Expressions (`AnimatePresence mode="wait"`):**
  - Positioned beside the live Viability Score readout in both Curated Theses and Parametric Sliders views.
  - Renders true transparent character portraits matching empirical scorecard thresholds:
    - **Score >= 75 (High Viability):** Displays `public/brand/yashi-impressed.png` with green accent badge `"Yashi • Impressed"`, caption: "High Defensibility thesis. Clear pricing leverage."
    - **Score 50–74 (Analytical / Medium):** Displays `public/brand/yashi-hero.png` with amber accent badge `"Yashi • Scrutinizing"`, caption: "Unit economics fragile. Validate acquisition channel."
    - **Score < 50 (Brutal Roast Mode):** Displays `public/brand/yashi-roast.png` with coral/danger badge `"Yashi • Roasting"`, caption: "Fatal commoditization trap. Incumbents will crush this."
  - Smooth spring cross-fade (`duration: 0.2s`, `scale: [0.95, 1]`) ensuring zero layout jitter.
    - **Score < 50 (Roast / Coral):** Badge border `border-accent-danger/40 bg-accent-danger/10 text-accent-danger`, micro-badge "Yashi • Roasting", caption "Fatal commoditization trap. Incumbents will crush this."

### Section 7: 100+ Websites 5-Lane Scraping Kinetic Showcase
- **Animation:** Continuous infinite-scroll kinetic marquee with 5 parallel horizontal tracks moving at alternating speeds and directions (CSS `translate3d` GPU-accelerated).
- **Lanes Covered:**
  - Lane 1: Startup Discovery (Product Hunt, BetaList, Hacker News, YC Directory, TechCrunch).
  - Lane 2: Venture & Funding (Crunchbase, PitchBook, Tracxn, Dealroom, AngelList).
  - Lane 3: Social & Founder Communities (Reddit r/startups, X/Twitter, Indie Hackers, Quora).
  - Lane 4: IP & Technology (GitHub, Google Patents, ArXiv, SEC EDGAR filings).
  - Lane 5: Software Reviews & Customer Sentiment (G2, Capterra, Trustpilot, App Store).

### Section 8: Grounded Beta Testimonials
- **Design:** Clean quote cards without hyperbolic marketing fluff.
- **Card 1:** "ValidatorVc caught a direct YC W24 competitor doing the exact same thing we planned to build for 4 months. Saved us $18,000 in burn." — *Taran M., Founder, Ex-Amazon*.
- **Card 2:** "The Reddit pain-point scraper alone told us our proposed pricing model was 4x too high for SMBs. We pivoted before writing a line of code." — *Elena R., Bootstrapped SaaS*.
- **Card 3:** "Yashi grilled my pitch harder than my actual seed investors. We closed our pre-seed 2 weeks later." — *Dev K., Fintech Founder*.

### Section 9: FAQ Accordion
- 6 accessible disclosure items (`shadcn/ui Accordion` with full keyboard ARIA):
  1. *How does ValidatorVc search 100+ databases in 60 seconds?*
  2. *Will my startup idea remain private and confidential?* (Clear guarantee: ideas are never used for public model training; protected by row-level database security).
  3. *How is this different from asking ChatGPT or Claude directly?*
  4. *What is Yashi and can I customize her voice/personality?*
  5. *Is ValidatorVc completely free during beta?*
  6. *When does Phase 2 launch for waitlist members?*

### Section 10: Final Call-to-Action & Minimalist Footer
- **Final Banner:** High-contrast card with clean headline: "Don't Waste 6 Months on the Wrong Idea. Validate Today."
- **Footer Hierarchy:**
  - Left: Logo, copyright © 2026 ValidatorVc, founder contact (`purneshwar.dev@gmail.com`).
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
  - UI & security audit skill suites adhering to `AGENTS.md` verification gates.
