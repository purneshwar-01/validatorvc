# Master Roadmap — ValidatorVc

**Product:** ValidatorVc (`validatorvc.com`)  
**Founder & Engineering Lead:** Purneshwar (`purneshwar.dev@gmail.com`)  
**Core Mission:** Give early-stage founders an ultra-fast, data-backed AI venture validation partner that conducts multi-source market audits (100+ sites), pressure-tests unit economics, and provides interactive 3D AI feedback before capital or engineering hours are spent.  
**Strict Implementation Rule:** Docs-First Change Control Protocol enforced across all phases.

---

## Roadmap Overview & Phase Hierarchy

```mermaid
flowchart LR
    P1["Phase 1: Brand, Preloader, Landing Page & Waitlist"] --> P2["Phase 2: Auth, Dashboard & Live AI Validator MVP"]
    P2 --> P3["Phase 3: Viral Growth & Community Loops"]
    P3 --> P4["Phase 4: Deep Intelligence & Pro Tools"]
    P4 --> P5["Phase 5: Monetization & Global Scale"]

    style P1 fill:#2563EB,stroke:#1D4ED8,stroke-width:2px,color:#fff
    style P2 fill:#10B981,stroke:#059669,stroke-width:2px,color:#fff
    style P3 fill:#F59E0B,stroke:#D97706,stroke-width:2px,color:#fff
    style P4 fill:#6366F1,stroke:#4F46E5,stroke-width:2px,color:#fff
    style P5 fill:#F43F5E,stroke:#E11D48,stroke-width:2px,color:#fff
```

---

## Phase 1 — Brand, Preloader, Landing Page & Waitlist (Current Milestone)

### Objective
Deploy an Awwwards-grade, ultra-performant, responsive landing page on Cloudflare Pages that introduces the brand, showcases Yashi (our 3D AI partner), demonstrates 100+ site scraping intelligence, and captures high-intent waitlist conversions into Supabase with Cloudflare Turnstile bot protection.

### Step-by-Step Feature Specifications

#### 1.1 2.9s Animated Logo Preloader & Asset Pipeline
- **Asset:** `public/brand/logo-intro.mp4` (886 KB, 2.9s video duration).
- **Execution:** Instant autoplaying fullscreen overlay (`z-index: 1000`) on initial site load.
- **Background Synchronization:** While the 2.9s video plays, the browser asynchronously pre-warms and streams high-weight 3D assets (`character.vrm` 17.4 MB, `Walking.fbx` 4.04 MB, `Waving.fbx` 3.77 MB) from Cloudflare R2 / local cache.
- **Handoff:** Video completes or user skips → seamless CSS opacity crossfade (`duration: 0.6s, ease: "power2.out"`) revealing the interactive Hero section without layout shifts (CLS = 0).

#### 1.2 Global Navbar & Reactive Background Canvas
- **Navbar Elements:** 
  - Brand identity: Static emblem from `public/brand/logo-static.jpg` (crisp 32x32px rendering) + monospace typography `ValidatorVc`.
  - Minimal Navigation: "How it Works", "100+ Sites Engine", "Pricing", "FAQ".
  - Theme Control: 1-Click Light/Dark toggle with persistent local storage and system theme detection.
  - Primary CTA: "Join Waitlist" button triggering the modal.
- **Canvas Interaction:** Subtle GPU-accelerated interactive particle/dot grid reacting softly to cursor movement using requestAnimationFrame (RAF) throttling and zero CPU thrashing.

#### 1.3 Hero Section & Yashi Entrance Choreography
- **Hero Typography:** Crisp, unslop copywriting: "Stop Building In The Dark. Validate Your Startup In 60 Seconds Across 100+ Live Databases."
- **3D Canvas & Model Loading:**
  - Decoupled Three.js canvas hosting `public/models/character.vrm` ("Yashi").
  - Retargeted bone animation sequence: `Walking.fbx` (walks into viewport center-right from left/off-screen, ~1.8s) transitioning into `Waving.fbx` (waves friendly hand greeting).
  - Floating dialogue pill / speech bubble: *"Hey! I'm Yashi. Give me your 1-line startup idea, and I'll find your real competitors, TAM gaps, and pricing traps."*
- **Hero CTA:** Primary high-contrast button ("Get Early Access — It's Free") + secondary link ("Watch 60s Demo").
- **Waitlist Modal Flow:**
  - Form Fields: Email address (required, RFC 5322 validation) + "What feature do you want most?" (optional textarea).
  - Security: Embedded invisible Cloudflare Turnstile token verification.
  - Storage: Direct insertion into Supabase `public.waitlist` with Row Level Security (RLS).
  - Feedback: Clean inline toast confirmation ("You're on the priority list. Welcome aboard!"). Zero spam, zero intrusive redirects.

#### 1.4 Scroll-Linked GSAP Choreography (Hero → Standing Sidekick)
- **State Transition Machine:**
  - In Hero: Yashi is prominent (40% viewport width), centered-right, in active wave/idle state.
  - On Scroll Down: GSAP ScrollTrigger timeline smoothly translates, scales (to ~180px height), and docks Yashi to the fixed **bottom-right corner** (`bottom: 24px, right: 24px, z-index: 50`).
  - Standing Sidekick State: Yashi remains standing throughout all middle sections, breathing with a gentle procedural idle animation (chest breathing + subtle head micro-turn following cursor).
  - On Scroll Up: Smoothly reverses back to the full Hero position.
  - Performance Watchdog: If WebGL frame rate drops below 20 FPS on lower-end devices or mobile, swap dynamically to an optimized 2D render with zero layout jump. Respects `prefers-reduced-motion`.

#### 1.5 Interactive Landing Page Sections
1. **Mercury-Style 3D Tilt-to-Flat Product Preview:**
   - 3D interactive preview container of the ValidatorVc validation report.
   - Tilts on mouse move (3D perspective `rotateX`, `rotateY`), flattening smoothly to 2D view on scroll or click for complete readability.
2. **Attio / Clay Bento Grid (Core Capabilities):**
   - High-density bento grid featuring 4 asymmetric cards:
     - Card A: *Live Competitor Extraction* (extracts stealth & direct competitors).
     - Card B: *Pricing & Unit Economics Reality Check* (LTV/CAC ratio validator).
     - Card C: *Customer Pain Point Finder* (scrapes genuine Reddit/X complaints).
     - Card D: *Verdict Scorecard* (0–100 Venture Viability Score).
3. **Raycast-Style 1-Line Idea Mini-Sandbox:**
   - Interactive input bar: *"Type an idea (e.g. 'Stripe for drone delivery')..."*
   - Interactive preview: Instantly renders simulated mock validation card with radar charts and competitor breakdown to demonstrate product value prior to sign-up.
4. **100+ Websites 5-Lane Live Scraping Showcase:**
   - Kinetic, multi-speed horizontal ticker displaying audited sources:
     - Lane 1: Product Hunt, Y Combinator Directory, BetaList, Hacker News.
     - Lane 2: Crunchbase, PitchBook, Tracxn, Dealroom.
     - Lane 3: Reddit (r/startups, r/SaaS), X/Twitter, Indie Hackers.
     - Lane 4: SEC EDGAR, Google Patents, GitHub trending repos.
     - Lane 5: G2, Capterra, Trustpilot, App Store reviews.
5. **Grounded Beta Founder Testimonials:**
   - 3 authentic, understated testimonials from early-stage founders (B2B SaaS, D2C, AI tooling) with verified avatars, metrics, and quotes.
6. **FAQ Accordion:**
   - 6 collapsible items addressing speed, data freshness, privacy/IP security of ideas, and pricing.
7. **Final High-Conversion CTA & Minimalist Footer:**
   - Clean, focused closing invitation to join the waitlist.
   - Footer with copyright, privacy policy, terms, X/GitHub links, and status indicator ("All Systems Operational").

### Dependencies & Tech Constraints
- Framework: Next.js App Router (Cloudflare Pages compatible via `@cloudflare/next-on-pages` or static export).
- 3D Engine: Three.js + `@react-three/fiber` + `@pixiv/three-vrm` + Mixamo bone retargeting.
- Styling: Tailwind CSS v4 (`@theme`) + shadcn/ui accessible primitives.
- Animation: GSAP ScrollTrigger + Framer Motion.
- Backend: Supabase PostgreSQL (`waitlist` table) + Cloudflare Turnstile.

### Exit Criteria for Phase 1
- [ ] 2.9s MP4 preloader plays cleanly with seamless crossfade into Hero.
- [ ] Yashi VRM loads, plays walking + waving FBX animations, and docks smoothly to bottom-right corner on scroll.
- [ ] Waitlist form captures email + feature feedback into Supabase with Turnstile verification.
- [ ] 100% responsive across mobile (375px), tablet (768px), and desktop (1440px+).
- [ ] Lighthouse score: Performance >= 95 (LCP < 1.5s, CLS = 0, INP < 100ms), Accessibility = 100.
- [ ] Deployed live on Cloudflare Pages (`validatorvc.com`).

---

## Phase 2 — Auth, Dashboard & Live AI Validator MVP

### Objective
Provide authenticated users with a private, real-time workspace where they can submit raw startup ideas, trigger multi-database scraping, receive a comprehensive 10-point validation report, and interact directly with Yashi via voice or text.

### Step-by-Step Feature Specifications
1. **Supabase Authentication & Profiles:**
   - Passwordless Magic Link email login + Google OAuth.
   - Automatic user profile provisioning with credit tier initialization.
   - Protected `/dashboard` route group guarded by Next.js edge middleware.
2. **Saved Validation History & Workspace:**
   - Left sidebar listing historical validations with timestamp, verdict badge, and viability score.
   - Searchable, filterable idea catalog with tag grouping (SaaS, FinTech, Consumer, DevTools).
3. **4-Tier LLM Multi-Engine Fallback Chain:**
   - Tier 1: Groq (`llama-3.3-70b-versatile`) — ultra-low latency (<400ms TTFT).
   - Tier 2: Cerebras (`llama-3.3-70b`) — lightning backup inference.
   - Tier 3: Google Gemini 2.5 Flash — multi-modal analysis & long-context reasoning.
   - Tier 4: OpenRouter (`:free` endpoints) — zero-downtime safety net.
4. **3-Tier Search & Web Scraping Pipeline:**
   - Tier 1: Supabase Scrape Cache (checks for recently cached queries within 24–72 hours).
   - Tier 2: Tavily API & Exa.ai API (semantic competitor search & neural extraction).
   - Tier 3: DuckDuckGo API + Jina Reader (`r.jina.ai/<url>`) markdown extractor.
5. **Upstash Redis Burst Queue & Rate Limiter:**
   - Protects free-tier downstream APIs during viral traffic surges (1,000 requests/sec).
   - Enforces sliding-window rate limit: 5 free validations per IP/user per day.
6. **Live Interactive Yashi Session (Pitch & Pressure-Test):**
   - Full duplex text and voice interface.
   - Voice STT: Browser Web Speech API (`SpeechRecognition`).
   - Voice TTS: High-clarity Microsoft `edge-tts` with instant fallback to `window.speechSynthesis`.
   - Facial Emotion Sync: LLM output prepends emotion tokens `[EMOTION: NEUTRAL|SKEPTICAL|EXCITED|ALERT]`; Yashi's VRM blendshapes morph in real-time.
   - Mode Toggle:
     - *Validation-First Mode (Default):* Constructive venture capitalist lens with balanced risk metrics.
     - *Stress-Test Mode (Optional):* High-intensity devil's advocate pinpointing why 99% of customers won't pay.

### Exit Criteria for Phase 2
- [ ] Users can sign in via Google/Email and access `/dashboard`.
- [ ] Submitting a 1-line idea generates a complete 10-point report in < 25 seconds.
- [ ] 4-tier LLM and 3-tier scraping fallbacks execute automatically on rate limits or API outages.
- [ ] Yashi speaks validation insights with facial blendshape animation.

---

## Phase 3 — Viral Growth & Community Loops

### Objective
Turn every validation into an organic distribution flywheel that drives viral founder loops, referrals, and high-conversion social shares.

### Step-by-Step Feature Specifications
1. **Dynamic OpenGraph Score Share Cards:**
   - Automatically generates custom 1200x630px social preview cards via Satori / native edge SVG rendering (strictly zero Vercel).
   - Card displays: Idea title, Venture Viability Score (e.g., `87/100`), Top Unfair Advantage, and "Audited by ValidatorVc".
   - 1-click sharing to X/Twitter, LinkedIn, and WhatsApp.
2. **Public Startup Ideas Leaderboard (Opt-In):**
   - Founders can toggle idea visibility to "Public Showcase".
   - Community upvoting, feedback comments, and weekly "Top 10 Validated Concepts" ranking.
   - Generates high-authority indexable programmatic SEO pages (`/ideas/[slug]`).
3. **1-Click Browser Pitch Highlight Recorder:**
   - Records 30-second audio/video snippet of Yashi grilling the founder.
   - Exports clean MP4 / WebM with branded overlay ready for TikTok, X, and YouTube Shorts.
4. **Waitlist Priority & Referral Queue:**
   - Each waitlist user receives a unique referral link (`validatorvc.com?ref=ABC123`).
   - Real-time queue jumping: referring 3 founders moves the user up 50 spots.

### Exit Criteria for Phase 3
- [ ] OG images render dynamically with custom scores across social platform preview debuggers.
- [ ] Public leaderboard indexable and searchable by category.
- [ ] Viral K-factor >= 1.15 measured from social shares to waitlist signups.

---

## Phase 4 — Deep Intelligence & Pro Tools

### Objective
Expand beyond text-based ideation into multimodal visual audits, customer intent mining, and actionable venture scaffolding.

### Step-by-Step Feature Specifications
1. **Multimodal UI / Pitch Deck Visual Auditor:**
   - Founders upload pitch decks (PDF), Figma mockups, or live website URLs.
   - Multimodal LLM (Gemini 2.5 Flash) audits visual hierarchy, pricing clarity, and cognitive friction.
2. **"Customer Zero" Thread & Pain Point Miner:**
   - Deep crawls live Reddit, Discord, and niche forums to extract verbatim quotes of paying customers complaining about incumbent tools.
   - Groups complaints into *Feature Requests*, *Pricing Frustrations*, and *Unresolved Workflows*.
3. **CAC/LTV & Runway Sanity Calculator:**
   - Interactive financial model estimating customer acquisition cost, conversion benchmarks by industry, and break-even timeline.
4. **1-Click AI Waitlist Page Generator:**
   - Automatically scaffolds a dedicated micro-landing page for the validated idea with pre-written copy, FAQs, and lead capture form.

### Exit Criteria for Phase 4
- [ ] PDF and URL visual audits render structured recommendations in < 30 seconds.
- [ ] Customer Zero quotes display clickable source backlinks to original forum threads.
- [ ] Financial model produces exportable Excel/CSV projections.

---

## Phase 5 — Monetization & Global Scale

### Objective
Implement seamless low-friction micro-transactions and subscription tiers, generating sustainable cash flow while transitioning to enterprise-grade infra.

### Step-by-Step Feature Specifications
1. **2-Minute Free Hook & Micro-Paywall:**
   - Free tier delivers initial Venture Viability Score, Top 3 Competitors, and High-Level Verdict.
   - Full 15-page deep report locked behind micro-paywall:
     - India: **₹99** via Razorpay (UPI, NetBanking, Cards).
     - Global: **$2–$5** via Stripe Checkout (Apple Pay, Google Pay, Cards).
2. **Automated "Startup Audit" 15-Page PDF Export:**
   - Instant serverless PDF generation containing:
     - Executive Summary & Viability Matrix.
     - 100+ Source Competitor Landscape & Feature Matrix.
     - Target Persona Personas & Verbatim Pain Points.
     - Recommended Tech Stack & Unit Economics Model.
     - Go-to-Market (GTM) 30-Day Execution Playbook.
3. **Pro Subscription Tier ($19/mo or ₹1,499/mo):**
   - Unlimited validations, live screen-sharing sessions with Yashi, real-time competitor tracking alerts, and priority API quotas.
4. **Paid API Tier Switchover:**
   - When MRR exceeds $2,000, trigger seamless switch from free-tier LLM/scraping limits to dedicated provisioned Groq/OpenAI endpoints and enterprise proxy pools.

### Exit Criteria for Phase 5
- [ ] Razorpay and Stripe webhooks reliably unlock reports and dispatch PDF downloads via signed URLs.
- [ ] Chargeback and failure rates < 1%.
- [ ] Fully automated end-to-end transaction to PDF delivery in < 15 seconds.
