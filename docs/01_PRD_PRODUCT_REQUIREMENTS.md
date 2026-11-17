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
  - **Center:** Desktop navigation anchor links: `How it Works`, `100+ Sources`, `Audit Preview`, `FAQ`. Smooth scroll behavior with active section highlight.
  - **Right:**
    - Primary Button: `Join Waitlist ->` (`variant="default"`, cobalt background `#2563EB`).
    - *Theme Control Decoupling:* The theme toggle is decoupled from the navbar pill and rendered independently at the top-right corner of the website via the Kokonut UI Ceiling Pull Cord (`TopCornerLamp` using `@kokonutui/pull-cord`, scaled `0.42`–`0.56`), keeping the navbar compact and uncluttered.

### Section 2: Hero Section & Yashi Presentation
- **Layout:** Asymmetric 2-column desktop split (60% copy/actions, 40% interactive presentation card). On mobile (<768px), stacked vertically with the presentation card positioned above the fold.
- **Headline (H1):** "Stop Building In The Dark. Validate Your Startup In 60 Seconds Across 100+ Live Databases."
- **Subheadline:** "Stop wasting 6 months writing code for an idea that has 20 funded competitors or zero paying customers. Get cold, empirical market truth before you ship."
- **Atmospheric Background Canvas:**
  - Layered architectural grid and ambient spotlight cones.
  - Interactive/ambient contour paths powered by **Kokonut UI Background Paths** (`@kokonutui/background-paths` in `reactive-background.tsx`), providing subtle, animated vector currents behind the hero without CPU/GPU lag.
- **Yashi Hero Card (`yashi-hero-card.tsx`):**
  - High-craft 2.5D mouse-parallax card utilizing verified asset `public/brand/yashi-hero.png`.
  - Spring-damped `rotateX`, `rotateY`, and directional lighting shadows tracking cursor position in real time (`springConfig: { damping: 25, stiffness: 200 }`).
  - Tactile micro-interactions: Smooth click compression with status pill badge ("Yashi • Active Partner").
  - **Speech Bubble Removal:** The floating speech bubble overlay previously positioned above Yashi's card has been intentionally removed from the DOM and layout. This eliminates visual clutter, frees up vertical breathing room, and guarantees zero overlap with the corner pull-cord lamp across all viewports.
- **Hero CTA Cluster:**
  - Primary CTA: `Get Early Access — Free` (opens Waitlist Modal).
  - Secondary CTA: `Watch 60s Demo` (opens lightweight video modal or scrolls to Mercury tilt preview).
  - Social Proof Micro-copy: "★ Trusted by 300+ founders in closed beta · No credit card required".

### Section 3: Yashi Scroll-Linked Choreography
- **Exact State Machine:**

```mermaid
stateDiagram-v2
    [*] --> PRELOADER: Initial Page Load (logo-intro.mp4)
    PRELOADER --> HERO_WALK_IN: Video Ends / Fade Out
    HERO_WALK_IN --> HERO_WAVE: Walking.fbx Complete
    HERO_WAVE --> HERO_IDLE: Waving.fbx Complete (Eye tracking active)
    HERO_IDLE --> DOCKING_TRANSITION: User Scrolls Down Past Hero
    DOCKING_TRANSITION --> STANDING_SIDEKICK: Scroll > Hero Height
    STANDING_SIDEKICK --> HERO_IDLE: User Scrolls Back to Top
    STANDING_SIDEKICK --> FALLBACK_2D: FPS Drops Below 20 / Low-Power Mode
```

- **Scroll Interpolation Parameters:**
  - Managed via GSAP `ScrollTrigger` bound to page scroll progress.
  - Canvas container moves from absolute hero placement to `fixed` position:
    - Target: `bottom: 24px, right: 24px`.
    - Scale: Drops smoothly from 1.0 (Hero) to 0.45 (Corner Sidekick).
    - Z-Index: Stays pinned above content (`z-index: 40`), non-blocking to text interaction (`pointer-events: none` on canvas, clickable badge for chat).
  - Reverse Motion: Scrolling upward linearly maps back to full Hero presentation with zero frame drops.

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

### Section 5: Attio / Clay Style Bento Grid
- **Grid Layout:** 4 asymmetric Bento cards with subtle border highlight and interactive hover glow.
  - **Card 1 (Large - 2 cols): Live 100+ Source Competitor Extraction**
    - Visual: Animated live data scraper chips displaying verified data pulled from YC, Crunchbase, Product Hunt.
  - **Card 2 (Single col): Unit Economics & TAM Reality Check**
    - Visual: Interactive slider showing CAC vs LTV curve with green/red viability thresholds.
  - **Card 3 (Single col): Customer Zero Complaint Miner**
    - Visual: Verbatim Reddit quote cards with highlighted purchase intent keywords ("I would pay $100/mo for a tool that fixes this").
  - **Card 4 (Large - 2 cols): The 10-Point Venture Viability Scorecard**
    - Visual: Gauge chart breakdown evaluating Defensibility, Moat, Market Timing, Regulatory Risk, and Founder-Market Fit.

### Section 6: Raycast-Style 1-Line Idea Mini-Sandbox
- **Input Field:** Keyboard-friendly monospace input with blinking prompt cursor: `validatorvc > |`
- **Pre-populated Example Pills:**
  - "Stripe for drone deliveries"
  - "AI legal assistant for California tenant law"
  - "Figma for sound engineers"
- **Interactive Execution:** Typing or clicking an example pill renders an instant client-side simulated audit preview card with simulated telemetry in 0.3s, proving value before requesting email.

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
- **Specialized Workspace Skills:**
  - `scroll-world` (`.agents/skills/scroll-world/SKILL.md`): Advanced scroll-driven spatial choreographies, depth pacing, and section reveal mechanics.
  - UI & security audit skill suites adhering to `AGENTS.md` verification gates.
