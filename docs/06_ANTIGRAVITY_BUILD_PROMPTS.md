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
5. Implement a ThemeProvider (`next-themes`) supporting system preference and 1-click Light/Dark toggling with zero flash of unstyled content (FOUC).
6. Build the sticky `Navbar` component:
   - Left: Logo from `public/brand/logo-static.jpg` wrapped in a polished protective badge (`border border-border/40 bg-surface/80 rounded-lg p-1 w-9 h-9 flex items-center justify-center overflow-hidden`) to eliminate harsh white rectangular contrast against Dark Mode (`#09090B`), paired with monospace text `ValidatorVc` and `v1.0-beta` pill.
   - Center: Smooth-scroll anchor links (`How it Works`, `100+ Sources`, `Audit Preview`, `FAQ`).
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

## Prompt 3: Yashi 3D VRM Rig, Mixamo Retargeting & Scroll Docking

```markdown
/threejs-skills /gsap-scrolltrigger /ui-ux-pro-max /verification-before-completion

You are building Step 3 of Phase 1 for ValidatorVc following @docs/01_PRD_PRODUCT_REQUIREMENTS.md, @docs/02_TRD_TECH_ARCHITECTURE.md, and @docs/03_DESIGN_SYSTEM.md.

### Task Objectives:
1. Setup Three.js and React Three Fiber scene in `YashiCanvas.tsx`:
   - Dependencies: `three`, `@react-three/fiber`, `@pixiv/three-vrm`, `three-stdlib`.
   - Studio lighting: Ambient light (0.6 intensity), directional key light (1.2 intensity), cool rim light for edge definition without bleaching MToon colors.
   - Cap `devicePixelRatio` strictly at `1.5`.
2. Implement Decoupled VRM & Animation Retargeting in `useYashiRig.ts`:
   - Load `public/models/character.vrm` using `GLTFLoader` with `VRMLoaderPlugin`.
   - Load `public/animations/Walking.fbx` and `public/animations/Waving.fbx` via `FBXLoader`.
   - Retarget Mixamo bones (`mixamorigHips`, `mixamorigSpine`, etc.) onto VRM humanoid standard bones following the exact mapping in @docs/02_TRD_TECH_ARCHITECTURE.md.
   - Sequence:
     - Play `Walking.fbx` as Yashi steps into view (~1.8s).
     - Crossfade over 400ms to `Waving.fbx`.
     - Crossfade to procedural idle breathing with cursor-following eye tracking.
3. Build Yashi 2.5D Presentation Card (`src/components/yashi-hero-card.tsx`):
   - Fast, zero-lag 2.5D cursor parallax card using verified asset `public/brand/yashi-hero.png`.
   - Spring-damped `rotateX`, `rotateY`, and directional backlight tracking cursor movement in real time.
   - Interactive click feedback with status badge ("Yashi • Active Partner").
   - **Speech Bubble Elimination:** The floating speech bubble overlay above Yashi's card is completely removed to eliminate visual clutter and prevent any overlap with the corner pull-cord lamp.
4. Implement GSAP ScrollTrigger Choreography & Scroll-World Skill:
   - Guided by `.agents/skills/scroll-world/SKILL.md` for kinetic pacing and smooth performance budgeting.
   - Floating Yashi sidekick pill (`yashi-sidekick-pill.tsx`) docks smoothly as the user scrolls past the hero section.
   - Smoothly reverses to hero state on scroll up without layout jank.
5. Implement 20 FPS Watchdog & Accessibility:
   - If `prefers-reduced-motion` is true, eliminate translation walk-in and start in stationary idle.

### Verification & Security Gate (Tier 1):
- Character walks in, waves, and blinks with natural humanoid physics.
- Scroll transition is 60fps smooth without layout jitter.
- Model path is fully decoupled via `NEXT_PUBLIC_VRM_URL`.
- Run `/cc-skill-security-review`, `/find-bugs`, and `/ponytail-review`; resolve all findings before proceeding.
```

---

## Prompt 4: Interactive Landing Page Showcase Sections

```markdown
/ui-ux-pro-max /gsap-scrolltrigger /copywriting /verification-before-completion

You are building Step 4 of Phase 1 for ValidatorVc following @docs/01_PRD_PRODUCT_REQUIREMENTS.md and @docs/03_DESIGN_SYSTEM.md.

### Task Objectives:
Implement the 5 interactive showcase sections:
1. **Mercury-Style 3D Tilt-to-Flat Product Preview (`ProductPreview.tsx`):**
   - 3D container displaying a sample 10-point venture validation report (Score: `84/100`, Competitor Radar, Customer Complaints, Pricing Matrix).
   - Dynamic 3D tilt reacting to mouse position; smoothly flattens to 2D on hover/click for full readability.
2. **Attio / Clay Bento Grid (`BentoFeatures.tsx`):**
   - 4 asymmetric cards:
     - Card A: Live Competitor Extraction (100+ sources).
     - Card B: Unit Economics Reality Check (CAC vs LTV curve).
     - Card C: Customer Zero Pain Point Miner (Reddit/X complaints).
     - Card D: 10-Point Venture Viability Scorecard.
3. **Raycast-Style 1-Line Idea Mini-Sandbox (`IdeaSandbox.tsx`):**
   - Monospace input bar `validatorvc > |` with 3–4 curated preset idea pills ("Stripe for drones", "AI legal tenant assistant", "Figma for audio", "Substack for micro-podcasts").
   - Clicking an idea renders an instant simulated preview card in 0.3s with radar metrics, incurring **₹0 / $0 in LLM or scraping API costs**.
4. **100+ Websites 5-Lane Scraping Kinetic Marquee (`ScrapingLanes.tsx`):**
   - 5 parallel horizontal tracks moving at alternating speeds (Product Hunt, Crunchbase, Reddit, SEC EDGAR, G2).
   - Smooth pause on hover; GPU-accelerated CSS marquee with left/right linear fade mask.
5. **Beta Testimonials & FAQ Accordion (`TestimonialsAndFAQ.tsx`):**
   - 3 grounded founder testimonials with verified avatars and burn-rate savings metrics.
   - 6 accessible collapsible FAQ items.

### Verification & Security Gate (Tier 1):
- All animations maintain 60 FPS.
- Zero purple AI gradients; clean Linear/Stripe dark and light styling.
- Responsive and readable across mobile, tablet, and desktop viewports.
- Run `/cc-skill-security-review`, `/find-bugs`, and `/ponytail-review`; resolve all findings before proceeding.
```

---

## Prompt 5: Waitlist Modal, Cloudflare Turnstile & Supabase Integration

```markdown
/supabase-postgres-best-practices /cloudflare-workers /cloudflare-security-audit /ui-ux-pro-max /verification-before-completion

You are building Step 5 of Phase 1 for ValidatorVc following @docs/01_PRD_PRODUCT_REQUIREMENTS.md, @docs/02_TRD_TECH_ARCHITECTURE.md, and @docs/04_DATABASE_SCHEMA.sql.

### Task Objectives:
1. Build `WaitlistModal.tsx` using `@radix-ui/react-dialog` and Framer Motion:
   - Clean, centered dialog triggered by any "Join Waitlist" or "Get Early Access" CTA button.
   - Form fields:
     - Email Address (required, validated with strict email regex).
     - "What feature do you want most?" (optional textarea).
   - Embed invisible Cloudflare Turnstile verification widget (`@marsidev/react-turnstile`).
2. Build Edge API Route `src/app/api/waitlist/route.ts`:
   - Validates request payload using Zod.
   - Verifies Turnstile token against Cloudflare siteverify endpoint (`https://challenges.cloudflare.com/turnstile/v0/siteverify`).
   - Inserts record into Supabase `public.waitlist` using `@supabase/supabase-js`.
   - Handles duplicate emails gracefully by returning `{success: true, message: "You're already on the priority list!"}`.
3. Build Rate Limiting with Upstash Redis (`@upstash/ratelimit`):
   - Limits IP to max 10 waitlist submissions per hour to prevent spam.
4. Client Feedback & Confirmation:
   - Displays clean checkmark confirmation message with user's unique referral link.
   - Closes automatically or upon user click.

### Verification & Security Gate (Tier 1):
- Submitting an email writes a valid row to Supabase `waitlist` table.
- Turnstile blocks automated bot requests.
- Duplicate submission returns friendly status without database error.
- Run `/cc-skill-security-review`, `/cloudflare-security-audit`, `/007`, `/find-bugs`, and `/ponytail-review`.
- Run secret and SAST checks; confirm zero data leakage or RLS policy gaps before proceeding.
```

---

## Prompt 6: Cloudflare Pages Deployment & CI/CD Security Pipeline (Tier 2 Gate)

```markdown
/cloudflare-pages /workers-best-practices /nextjs-on-cloudflare /core-web-vitals /cloudflare-security-audit /verification-before-completion

You are completing Step 6 of Phase 1 for ValidatorVc following @docs/02_TRD_TECH_ARCHITECTURE.md and @docs/05_FREE_TIER_LIMITS_AND_SCALING.md.

### Task Objectives:
1. Configure Cloudflare Pages build pipeline:
   - Setup `@cloudflare/next-on-pages` or static export configuration.
   - Configure environment variables in Cloudflare dashboard (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CLOUDFLARE_TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`).
2. Configure Cloudflare R2 bucket for production media delivery:
   - Upload `character.vrm`, `Walking.fbx`, `Waving.fbx`, `logo-intro.mp4`.
   - Configure custom domain or CDN public URL with `Cache-Control: public, max-age=31536000, immutable`.
3. Configure Tier 2 Security Pipeline:
   - Create `.github/workflows/codeql.yml` (`github/codeql-action`) executing semantic security scans on push/PR.
   - Configure staging penetration testing run using `KeygraphHQ/shannon` before production release.
4. Execute Complete Production Verification:
   - Lighthouse Audit: Performance >= 95, Accessibility = 100, Best Practices = 100, SEO = 100.
   - Web Vitals Check: LCP < 1.2s, CLS = 0.000, INP < 80ms.
   - Test end-to-end waitlist flow in production URL (`validatorvc.com`).

### Verification & Security Gate (Tier 2):
- CodeQL workflow passes with 0 alerts.
- Shannon staging pentest clean on API and Turnstile boundaries.
- Production deployment live on Cloudflare Pages with zero egress or bandwidth charges incurred.
```
