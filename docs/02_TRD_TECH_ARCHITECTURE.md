# Technical Architecture Document (TRD) — ValidatorVc

**System:** ValidatorVc (`validatorvc.com`)  
**Architecture Paradigm:** Edge-first, zero-egress, fault-tolerant resilient mesh with multi-tier automatic fallbacks across all critical paths.  
**Primary Hosting:** Cloudflare Pages + Cloudflare Workers + Cloudflare R2 + Supabase + Upstash Redis.

---

## 1. End-to-End System Topology

```mermaid
flowchart TD
    subgraph Client ["Client Browser (Desktop & Mobile)"]
        UI["Next.js App Router (React 19 + Tailwind v4)"]
        Preloader["2.9s MP4 Preloader Overlay"]
        ThreeCanvas["Three.js / R3F Canvas"]
        YashiRig["@pixiv/three-vrm + Mixamo Retargeting"]
        FPSWatchdog["FPS & WebGL Watchdog (<20 FPS fallback)"]
        SpeechEngine["Web Speech API (STT) + edge-tts (TTS)"]
    end

    subgraph EdgeDelivery ["Cloudflare Global Network ($0 Egress)"]
        CFPages["Cloudflare Pages (Static & SSR)"]
        R2["Cloudflare R2 Bucket (25.2 MB 3D/Video Assets)"]
        Turnstile["Cloudflare Turnstile (Bot Shield)"]
        Workers["Cloudflare Workers (Edge API Routes)"]
    end

    subgraph StorageQueue ["State, Database & Burst Protection"]
        SupabaseDB[("Supabase PostgreSQL (RLS Protected)")]
        UpstashRedis[("Upstash Redis (Burst Queue & Rate Limiter)")]
    end

    subgraph AIEngine ["4-Tier LLM Resilient Fallback"]
        T1_Groq["Tier 1: Groq (Llama-3.3-70b @ 300 t/s)"]
        T2_Cerebras["Tier 2: Cerebras (Llama-3.3-70b)"]
        T3_Gemini["Tier 3: Google Gemini 2.5 Flash"]
        T4_OpenRouter["Tier 4: OpenRouter (:free endpoints)"]
    end

    subgraph SearchEngine ["3-Tier 100+ Sites Scraping Chain"]
        S1_Cache["Tier 1: Supabase 72h Scrape Cache"]
        S2_TavilyExa["Tier 2: Tavily & Exa.ai Semantic Search"]
        S3_JinaDDG["Tier 3: DuckDuckGo + Jina Reader (r.jina.ai)"]
    end

    Client --> CFPages
    Preloader --> R2
    ThreeCanvas --> R2
    UI --> Turnstile
    UI --> Workers
    Workers --> UpstashRedis
    UpstashRedis --> SupabaseDB
    Workers --> AIEngine
    Workers --> SearchEngine

    T1_Groq -.->|Failover| T2_Cerebras
    T2_Cerebras -.->|Failover| T3_Gemini
    T3_Gemini -.->|Failover| T4_OpenRouter

    S1_Cache -.->|Miss| S2_TavilyExa
    S2_TavilyExa -.->|Rate Limit| S3_JinaDDG
```

---

## 2. Layer-by-Layer Architectural Specifications

### 2.1 Frontend & Build Stack
- **Framework:** Next.js (App Router, Server & Client Components separation).
  - Compatible with `@cloudflare/next-on-pages` edge runtime or static generation mode (`output: 'export'`).
- **Core Dependencies & Typography:**
  - `react`: `^19.0.0`
  - `react-dom`: `^19.0.0`
  - `typescript`: `^5.6.0` (Strict mode enabled, `noImplicitAny: true`, `strictNullChecks: true`).
  - `tailwindcss`: `^4.0.0` (CSS-first `@theme` syntax, eliminating legacy JS config).
  - `next/font/google`:
    - `Bricolage_Grotesque` / `Syne` (variable: `--font-display`, display & headlines, bold 700/800, tight tracking `-0.035em`, fluid clamp sizing).
    - `Instrument_Serif` (variable: `--font-serif`, italic display accent for editorial contrast on hero and key phrases, e.g. *"In 60 Seconds."*).
    - `DM_Sans` (variable: `--font-sans`, Swiss Neo-Grotesque body, UI pills, labels, buttons, cards, 400/500/600/700).
    - `JetBrains_Mono` (variable: `--font-mono`, restricted strictly to numeric figures, scores, percentages, currency, tabular numerals `font-variant-numeric: tabular-nums`).
  - `@radix-ui/*`: Accessible unstyled primitives for Dialog, Accordion, Dropdown, Tooltip.
  - `lucide-react`: Lightweight SVG icons.
- **Component Registry & Kokonut UI:**
  - Configured in `components.json` with `@kokonutui` namespace mapping to `https://kokonutui.com/r/{name}.json`.
  - `@kokonutui/background-paths`: Kinetic vector contour animation mounted in `src/components/reactive-background.tsx` under ambient spotlights.
  - `@kokonutui/pull-cord`: Tactile SVG hanging pull-cord lamp integrated into `src/components/top-corner-lamp.tsx`, anchored `fixed top-0 right-[-10px] sm:right-2 md:right-4 lg:right-8` with responsive scale factor `0.42`–`0.56`. Controls global `next-themes` state with zero navbar interference.
  - `@kokonutui/dot-field`: Interactive canvas-based halftone membrane in `src/components/kokonutui/dot-field.tsx` integrated into the hero section background (`HeroSection`), featuring spring physics, swipe wakes, and click shockwave dissipation with automatic sleep on settle and dark/light mode color sampling.
- **Animation & Motion Orchestration:**
  - `gsap`: `^3.15.1`
  - `@gsap/react`: `^2.1.2` (`useGSAP` hook for scoped cleanup, lifecycle safety, and `ctx.revert()` cleanup on unmount).
  - `ScrollTrigger`: Scroll-linked frame scrubbing, pinning, and timeline interpolation.
  - `framer-motion`: `^14.14.0` (UI micro-interactions, spring physics, modal dialog enter/exit, and section corner edge-peeks).
  - Workspace Skill: `scroll-world` (`.agents/skills/scroll-world/SKILL.md`) for 41-frame sequence scrubbing, seek-smoothing via `requestAnimationFrame`, progressive asset caching, and viewport pacing.
  - **Kinetic Typography & Scroll Reveals (`emilkowalski/skills`):**
    - Hero Arrival Reveal: Masked line/word reveal (`y: 100% -> 0%`, `opacity: 0 -> 1`, `cubic-bezier(0.16, 1, 0.3, 1)`) triggered after preloader completes or on mount.
    - Section H2 Viewport Reveals: GPU-only `whileInView` slide-up reveals (`opacity: 0 -> 1, y: 24 -> 0`, cubic-bezier `(0.16, 1, 0.3, 1)`, `viewport={{ once: true, margin: "-50px" }}`), respecting `prefers-reduced-motion`.
    - **Word-by-Word Scroll-Scrubbed Statement:** Editorial thesis statement above the Problem section illuminating word-by-word on scroll via Framer Motion / GSAP.
    - **Problem Card `clip-path` Curtain Wipes:** Smooth GPU-accelerated curtain wipe reveals on the 3 Problem Trap cards.
  - **Hero 3D Depth Sandwich:**
    - Giant bold display watermark word (`"VALIDATE"`) layered at `z-0` behind transparent Yashi `<canvas>` (`z-10`) with realistic soft studio drop-shadow and subtle scroll parallax, creating deep spatial layers while keeping Hero copy (`z-20`) and the `1.png..41.png` Pinned Laptop Portal Zoom 100% smooth.
  - **Scroll-Velocity Accelerated SVG Brand Marquee:**
    - Real inline monochrome brand SVG logos (`Y Combinator`, `Sequoia`, `a16z`, `GitHub`, `Reddit`, `Crunchbase`, `Product Hunt`, `Stripe`, `SEC`, `USPTO`) with Framer Motion `useVelocity` scroll-speed boost.
  - **Interactive X-Ray Wipe Slider (`#solution`):**
    - Draggable / hoverable Before-After comparative slider juxtaposing generic AI praise vs ValidatorVc empirical audit findings.
  - **Clean Neutral Card Surfaces & Crisp Borders:**
    - Cards across Social Proof, Problem Statement, Validation Sandbox, Sticky Steps, and the Final CTA use clean `#FFFFFF` (light mode) / `#111114` (dark mode) surfaces (`bg-surface`) with crisp neutral `#E4E4E7` / `#27272A` borders (`border-border/80`).
    - Cursor-tracking radial spotlight / sun-ray border glows and blue card hover tints are omitted in favor of an understated, high-contrast Swiss editorial finish.
  - **Final CTA Surface Pure Monochrome Calibration:**
    - Removal of the legacy blue spotlight glow (`bg-primary/10 blur-3xl`) to establish an editorial monochrome finish (`#FFFFFF` in light mode, `#111114` in dark mode) with neutral borders.
  - **Numeric Telemetry Count-Up Micro-Animations:**
    - Framer-motion driven GPU-only counter triggers upon card entry (`whileInView`, `once: true`), interpolating numbers (`$140,000`, `6 Months`, `100%`, `$100k+`).
  - **Non-Blocking Yashi Sidekick Pill Positioning:**
    - Compact collapsible geometry (`max-w-xs`, bottom-5 right-5) with safe margin offsets ensuring it never covers the Final CTA "Get Early Access" button or Sandbox interaction telemetry.

---

### 2.2 Hosting, Edge & Asset Delivery (Cloudflare Stack)

#### Cloudflare Pages
- Houses the Next.js frontend application with zero-cost global edge CDN replication.
- Unlimited bandwidth and edge requests under Cloudflare's free plan.
- Custom domain routing: `validatorvc.com` with auto-renewing SSL/TLS 1.3 certificates.

#### Cloudflare R2 Asset Bucket
- **Storage Purpose:** Hosts heavy static media assets to guarantee $0 egress and 0 bandwidth charges:
  - `character.vrm` (~17.4 MB)
  - `Walking.fbx` (~4.04 MB)
  - `Waving.fbx` (~3.77 MB)
  - `logo-intro.mp4` (~886 KB)
  - Total cold payload: ~26.1 MB.
- **Cache-Control Headers:**
  ```http
  Cache-Control: public, max-age=31536000, immutable
  Access-Control-Allow-Origin: *
  Content-Type: model/gltf-binary | video/mp4 | application/octet-stream
  ```
- **Local Fallback:** Development environment directly serves local copies from `public/models/`, `public/animations/`, and `public/brand/`.

#### Cloudflare Turnstile
- Invisible bot detection embedded in the Waitlist and Pitch submission forms.
- Replaces friction-heavy reCAPTCHA / hCaptcha without interactive user puzzles.
- Verified on server edge before reaching Supabase.

#### Deployment Fallback Strategy
- Primary: `@cloudflare/next-on-pages` deploy to Cloudflare Pages.
- Secondary Fallback: Static HTML export (`next export` / `dist`) deployable to Netlify or Vercel with zero code changes.

---

### 2.3 3D Character Pipeline & VRM Decoupling Architecture

#### VRM Loading & Decoupling Standard
- Built on Three.js (`three`), `@react-three/fiber`, and `@pixiv/three-vrm`.
- **Decoupled Model Loader Interface:**
  The 3D loader accepts an abstract model URI configured via environment variable:
  ```typescript
  const VRM_MODEL_URL = process.env.NEXT_PUBLIC_VRM_URL || '/models/character.vrm';
  ```
  Any valid VRM 0.0 or VRM 1.0 humanoid avatar placed at this URI replaces Yashi with zero modifications to animation controllers, shaders, or viewport code.

#### Bone Retargeting Engine (Mixamo FBX → VRM Humanoid)
Mixamo FBX animations use standardized bone naming (`mixamorig:Hips`, `mixamorig:Spine`, `mixamorig:RightArm`, etc.) which maps directly into VRM humanoid standard bones (`hips`, `spine`, `rightUpperArm`, etc.):
```typescript
import { VRM, VRMHumanBoneName } from '@pixiv/three-vrm';
import * as THREE from 'three';

export function retargetMixamoAnimation(
  vrm: VRM,
  fbxClip: THREE.AnimationClip
): THREE.AnimationClip {
  const tracks: THREE.KeyframeTrack[] = [];
  const boneMap: Record<string, VRMHumanBoneName> = {
    'mixamorigHips': 'hips',
    'mixamorigSpine': 'spine',
    'mixamorigSpine1': 'chest',
    'mixamorigSpine2': 'upperChest',
    'mixamorigNeck': 'neck',
    'mixamorigHead': 'head',
    'mixamorigLeftArm': 'leftUpperArm',
    'mixamorigLeftForeArm': 'leftLowerArm',
    'mixamorigLeftHand': 'leftHand',
    'mixamorigRightArm': 'rightUpperArm',
    'mixamorigRightForeArm': 'rightLowerArm',
    'mixamorigRightHand': 'rightHand',
    'mixamorigLeftUpLeg': 'leftUpperLeg',
    'mixamorigLeftLeg': 'leftLowerLeg',
    'mixamorigLeftFoot': 'leftFoot',
    'mixamorigRightUpLeg': 'rightUpperLeg',
    'mixamorigRightLeg': 'rightLowerLeg',
    'mixamorigRightFoot': 'rightFoot'
  };

  fbxClip.tracks.forEach((track) => {
    const trackNameParts = track.name.split('.');
    const fbxBoneName = trackNameParts[0];
    const property = trackNameParts[1];
    const vrmBoneName = boneMap[fbxBoneName];

    if (vrmBoneName) {
      const vrmNode = vrm.humanoid?.getNormalizedBoneNode(vrmBoneName);
      if (vrmNode) {
        const newTrackName = `${vrmNode.name}.${property}`;
        tracks.push(
          property === 'quaternion'
            ? new THREE.QuaternionKeyframeTrack(newTrackName, track.times, track.values)
            : new THREE.VectorKeyframeTrack(newTrackName, track.times, track.values)
        );
      }
    }
  });

  return new THREE.AnimationClip(fbxClip.name, fbxClip.duration, tracks);
}
```

#### Yashi Scroll Canvas (`src/components/yashi-scroll-canvas.tsx`) & Shared 16:9 Coordinate-Locked Portal
- **Alpha-Transparent Image-Sequence Scrubbing Engine:**
  - Implements the high-performance `scroll-world` pattern scrubbing 41 true alpha-transparent PNG frames (`public/brand/yashi-frames/1.png`..`41.png`, 1920x1080 resolution).
  - Renders directly onto an HTML5 `<canvas>` via 2D rendering context with native alpha channel (`ctx.clearRect(0, 0, width, height)` followed by `ctx.drawImage`).
  - **Zero Blend-Mode Hacks:** Zero `mix-blend-multiply` and zero `rembg` processing. The frames are natively transparent and blend seamlessly into any Light or Dark background.
  - **Zero Card Box, Border, or Badges:** All card borders, bounding boxes, background overlays, `"Yashi • Active Partner"` pills, and `"Scroll to scrub"` captions are completely omitted. Yashi stands directly in the viewport canvas.
  - Frame `1.png` is preloaded eagerly on mount for **0ms LCP delay** at scroll `0`. Frames `2.png`..`41.png` are cached progressively in background batches without blocking the main thread.
- **Shared 16:9 Coordinate-Locked Container Architecture:**
  - `<canvas>` (`w-full h-full object-contain`) and the In-Laptop Preview overlay live inside the **exact same `16:9` (`aspect-video`) container**, eliminating coordinate drift and magic pixel offsets across all viewport resolutions and aspect ratios.
  - **Measured Laptop Screen Bounds (Frames 32, 36, 41):**
    - Frame 32 (Approaching): `left = 19.11%`, `top = 12.59%`, `width = 61.63%`, `height = 69.63%`, center = `(49.92%, 47.41%)`.
    - Frame 36 (Facing Camera): Screen display area `left = 12.52%`, `top = 4.81%`, `width = 75.39%`, `height = 85.00%`. Safe inset preview box: `left: 15.0%`, `top: 7.0%`, `width: 70.0%`, `height: 80.0%` with `rounded-xl overflow-hidden`.
    - Frame 41 (Full Screen): Screen display area `left = 7.15%`, `top = 2.69%`, `width = 85.77%`, `height = 92.50%`, center = `(50.04%, 49.03%)`.
    - **Screen Geometric Center (`transform-origin`):** `50.0% 47.0%` inside the 16:9 frame.
- **Tight `100vh` Framing & Full-Bleed Top Edge Presentation (`scroll = 0`):**
  - Compact top padding below the floating Navbar so the entire Hero (H1 + subtext + 3 feature pills + Waitlist form + trust line) fits cleanly within `100vh` without vertical clipping.
  - **Full-Bleed Yashi Touching Top Edge (`scroll = 0`):** Anchored directly to `top-0` (positioned behind `z-50` floating Navbar) with `offsetY = 0` so top hair contour touches the top of the viewport seamlessly with zero floating gap. On desktop, initial position sits on the right (`xPercent: 22`), transitioning to center (`xPercent: 0`) as left copy fades.
  - **Zero Fast-Scroll Bleed & Explicit Stacking:** Pinned Hero outer container features an explicit opaque background (`bg-[#FAFAFA] dark:bg-[#09090B]`) and `z-20` stacking with `pinSpacing: true` so the `Startup Audit` section below can never bleed or overlap behind Yashi even during fast reverse scrolling.
  - Managed by a single unified `gsap.context()` + `ScrollTrigger` timeline on the `100vh` Hero section (`pin: true`, `pinSpacing: true`, `anticipatePin: 1`, `scrub: 0.35`, `end: "+=2200"`), eliminating competing scroll libraries and scroll jitter.
  - Below-the-fold sections (`Startup Audit`, `Sticky Cards`) remain completely hidden below the pin spacer until unpinning — zero text overlap.
- **In-Laptop Preview Portal Choreography:**
  - **0% → 55% scroll (Pinned Scrubbing & Copy Fade):**
    - The Hero stays strictly pinned in place while the page does NOT scroll down.
    - Left Hero copy fades out smoothly (`opacity: 1 → 0`, `y: 0 → -24px` starting at progress 0.15).
    - `YashiScrollCanvas` scrubs transparent frames `1.png`..`28.png` while container glides to horizontal center.
  - **50% → 60% scroll (In-Laptop Preview Fade-In):**
    - The In-Laptop Preview fades in (`opacity: 0 → 1`) showing the **Startup Audit** mockup (matching the actual section below for seamless continuity).
    - Positioned strictly inside the black laptop bezel at `left: 15.0%`, `top: 7.0%`, `width: 70.0%`, `height: 80.0%` with zero bottom gap.
  - **60% → 100% scroll (True Screen-Center Zoom to `100vw × 100vh`):**
    - The 16:9 container scales up smoothly from its exact screen center (`transform-origin: 50.0% 47.0%`) until the laptop screen fills `100vw × 100vh`.
    - **Clean Unpin & Seamless Startup Audit Handoff:** At `100%`, unpins cleanly directly into the interactive `Startup Audit` section with zero pop, jump, or fast-scroll flash. Reverse scrolling smoothly zooms back out to Frame 1.
- **Performance, Z-Index, Sidekick Timing & Lifecycle Safety:**
  - `YashiSidekickPill` stays strictly hidden (`opacity-0 pointer-events-none`) throughout the entire Hero pin (`scrollY <= 2200px`) and only appears AFTER the Hero unpins into the lower sections.
  - Navbar (`z-50`) and `TopCornerLamp` (`z-50`) remain clickable at all times.
  - Navbar anchor links (`#social-proof`, `#problem`, `#solution`, `#how-it-works`, `#faq`, `#waitlist`) scroll smoothly past the GSAP pin spacer.
  - Complete GSAP context wrapping with `ctx.revert()` cleanup on component unmount.
  - `devicePixelRatio` clamped at `Math.min(window.devicePixelRatio, 2)`.
  - On `prefers-reduced-motion: reduce`, pinning and scrubbing are disabled, presenting static frame `1.png` with standard linear scrolling.
- **7-Step High-Converting Page Architecture:**
  - **Step 1: Hero (100vh Pinned Laptop Portal):** Single unified GSAP ScrollTrigger timeline pins the 100vh hero while scrubbing frames 1..41, centering the laptop and expanding the in-laptop report card with 3D depth sandwich (watermark positioned on right half behind Yashi's upper shoulders/head, `text-zinc-900/[0.08] dark:text-white/[0.09]`, clean reload scroll reset to `top: 0`, and sleek inline editorial trust strip replacing generic pill badges).
  - **Step 2: Social Proof (#social-proof):** Immediate post-hero trust anchor featuring founder proof cards ($140,000 saved, 6 months runway saved, 100% IP confidentiality) with `@kokonutui/metric-card` micro-sparklines, and velocity-accelerated monochrome SVG brand marquee (50s/55s calm base pacing with gentle velocity nudge and hover pause).
  - **Step 3: Problem Statement (#problem):** Preceded by word-by-word scroll-illuminated statement. The brutal financial and runway cost of building in the dark ($100k+ burned, 6-9 months lost) with `clip-path` curtain reveals and custom visual telemetry meters.
  - **Step 4: Solution / Value (#solution):** 15-Page Startup Audit 3D tilt report preview + `@kokonutui/page-flip` 6-page interactive flippable audit dossier + Swiss-typography Before/After X-Ray Wipe Slider + Interactive Validation Sandbox with `@kokonutui/apple-activity-card` 3-ring live gauges.
  - **Step 5: How It Works (#how-it-works):** Sticky Stacked Cards `01: Thesis Stress-Test`, `02: 100+ Live Scrapers`, `03: VC-Ready Scorecard` with dynamic sticky top offsets (`calc(5rem + idx * 1.5rem)`) and live activity rings/bars.
  - **Step 6: FAQs (#faq):** Accessible Radix Accordion resolving core founder objections.
  - **Step 7: Final Benefit-Driven CTA & Footer (#waitlist):** Waitlist conversion form with Turnstile protection, architectural card framing, and clean footer.
- **Dynamic Viability Scoring Telemetry:**
  - Score `>= 75` (High Viability): `text-accent-success bg-accent-success/10`.
  - Score `50–74` (Analytical / Medium): `text-accent-warning bg-accent-warning/10`.
  - Score `< 50` (Critical Risk Mode): `text-accent-danger bg-accent-danger/10`.
- **Motion Craft & Frame Budget Enforcement (`emilkowalski/skills`):**
  - Hardened `2.9s` non-blocking preloader with session tracking (`sessionStorage.getItem('validatorvc_intro_seen')`).
  - Radix Accordion transitions powered by pure CSS `@keyframes accordion-down` and `@keyframes accordion-up` in `src/app/globals.css`.
  - Global `scroll-mt-24` on `#social-proof`, `#problem`, `#solution`, `#how-it-works`, `#faq`, and `#waitlist` preventing header overlap.
  - Zero `transition: all`; all transitions explicitly list composite properties.

---

### 2.4 Database & Burst Queue Architecture

#### Supabase (PostgreSQL)
- Host: Supabase Managed Postgres.
- Connection: Supabase Client SDK using `@supabase/ssr` for server-side auth verification and edge middleware compatibility.
- Security: Strict Row Level Security (RLS) on all tables.
  - Anon role can ONLY `INSERT` into `public.waitlist`.
  - Service role used exclusively in protected server edge routes.

#### Upstash Redis (Burst Queue & Rate Limiter)
- **Objective:** Absorb viral traffic spikes (up to 1,000 hits/second) and enforce strict sliding-window rate limits before requests hit downstream LLMs or scrapers.
- **Implementation:**
  ```typescript
  import { Ratelimit } from "@upstash/ratelimit";
  import { Redis } from "@upstash/redis";

  const redis = new Redis({
    url: process.env.UPSTASH_REDIS_REST_URL!,
    token: process.env.UPSTASH_REDIS_REST_TOKEN!,
  });

  // 5 validations per 24 hours per IP
  export const validationLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(5, "24 h"),
    analytics: true,
    prefix: "ratelimit:validation",
  });

  // 10 waitlist submissions per hour per IP
  export const waitlistLimiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(10, "1 h"),
    prefix: "ratelimit:waitlist",
  });
  ```

---

### 2.5 Resilient 4-Tier AI Brain (LLM Multi-Engine Fallback)

To achieve zero downtime on free-tier rate limits, all validation requests route through a multi-engine fallback pipeline:

```typescript
export interface LLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export async function executeResilientLLM(
  messages: LLMMessage[],
  temperature = 0.2
): Promise<string> {
  // Tier 1: Groq (Llama-3.3-70b-versatile) ~300 tokens/sec
  try {
    return await callGroqAPI(messages, temperature);
  } catch (err1) {
    console.warn("Tier 1 (Groq) failed/rate-limited. Falling back to Tier 2 (Cerebras)...", err1);
  }

  // Tier 2: Cerebras (Llama-3.3-70b)
  try {
    return await callCerebrasAPI(messages, temperature);
  } catch (err2) {
    console.warn("Tier 2 (Cerebras) failed. Falling back to Tier 3 (Google Gemini 2.5 Flash)...", err2);
  }

  // Tier 3: Google Gemini 2.5 Flash (Generative Language API)
  try {
    return await callGeminiAPI(messages, temperature);
  } catch (err3) {
    console.warn("Tier 3 (Gemini) failed. Falling back to Tier 4 (OpenRouter Free)...", err3);
  }

  // Tier 4: OpenRouter Free Endpoints
  return await callOpenRouterFreeAPI(messages, temperature);
}
```

#### Emotion Tag Protocol
Every LLM output stream contains an opening metadata tag for Yashi's facial animation:
`[EMOTION: NEUTRAL | SKEPTICAL | EXCITED | ALERT]`
The client parses this tag before text streaming begins and triggers the corresponding VRM blendshape morph target (`happy`, `angry`, `surprised`, `neutral`).

---

### 2.6 Voice Input & Output Architecture

#### Speech-to-Text (STT)
- Engine: Native browser **Web Speech API** (`window.SpeechRecognition` / `webkitSpeechRecognition`).
- Cost: **$0.00** (processed locally in-browser on client hardware).
- Fallback: Text input box remains accessible at all times.

#### Text-to-Speech (TTS)
- Primary Engine: Microsoft `edge-tts` (natural neural voices like `en-US-JennyNeural` or `en-US-AriaNeural`).
- Fallback Engine: Client-side **`window.speechSynthesis`** with customizable pitch and rate settings.
- Cost: **$0.00**.

---

### 2.7 3-Tier Web Scraping & 100+ Sites Search Architecture

```mermaid
flowchart TD
    Query["Incoming Validation Query"] --> CacheCheck{"Supabase Cache Hit? (< 72h)"}
    CacheCheck -- YES --> ReturnCache["Return Cached Competitor Data (0ms)"]
    CacheCheck -- NO --> Tier2{"Tavily / Exa.ai Free Tier Available?"}
    Tier2 -- YES --> ExecuteTavily["Extract Direct Competitors & GTM Data"]
    Tier2 -- NO / Exhausted --> Tier3["DuckDuckGo HTML + Jina Reader (r.jina.ai/<url>)"]
    ExecuteTavily --> SaveCache["Write to public.scrape_cache"]
    Tier3 --> SaveCache
    SaveCache --> FinalReport["Synthesize 100+ Database Verification"]
```

1. **Tier 1 (Supabase Cache):**
   Stores normalized domain audit records keyed by query hash. Cache TTL: 72 hours. Eliminates 60%+ of redundant competitor scraping.
2. **Tier 2 (Tavily & Exa.ai API):**
   Semantic multi-domain neural search extracting structured startup data, funding stages, and pricing tiers.
3. **Tier 3 (Zero-Cost Resilient Scraper):**
   DuckDuckGo instant search + Jina Reader (`https://r.jina.ai/<url>`) markdown proxy. Requires no browser automation infrastructure and bypasses standard anti-bot firewalls cleanly.

---

### 2.8 Edge Waitlist API & Non-Blocking Multi-Provider Notification Pipeline

- **Runtime Specification:**
  - 100% Cloudflare Edge Runtime (`export const runtime = 'edge';`).
  - Zero Node-only packages (`nodemailer`, `fs`, `path`).
- **Bot & Spam Defense:**
  - **Honeypot Input:** Hidden `website` input field. If filled, the route immediately and silently returns `200 { success: true, message: "Successfully added to waitlist" }` without database writes or email dispatch.
  - **Cloudflare Turnstile (Interaction-Only Mode):** 
    - Frontend widget configured with `appearance: "interaction-only"` and zero container gap when hidden. Normal human visitors experience a frictionless signup without visible challenge boxes, while risk-flagged traffic receives interactive verification seamlessly.
    - Server-side verification via `POST https://challenges.cloudflare.com/turnstile/v0/siteverify` using `process.env.TURNSTILE_SECRET_KEY` and client IP (`cf-connecting-ip` / `x-forwarded-for`). If invalid or missing (when configured in production), requests are rejected with `400 Bad Request`.
  - **Input Sanitization:** Email normalized to lowercase and validated with strict regex/Zod check. Optional `featureSuggestion` capped at 300 characters. Optional `source` validated as `'hero' | 'cta'`.
- **Database-First Persistence:**
  - Inserts record directly into Supabase `public.waitlist` using server-only `process.env.SUPABASE_SERVICE_ROLE_KEY`.
  - Graceful duplicate handling: Catches Postgres unique violation `23505` (or HTTP 409) and responds with `200 { success: true, message: "You're already on the priority list!" }`.
- **Primary + Auto-Fallback Email Notification Pipeline (Resend -> Brevo):**
  - Dispatched only after Supabase persistence attempt.
  - Wrapped in an isolated, non-blocking `try/catch` block.
  - **Primary Provider (Resend REST API):**
    - Calls `POST https://api.resend.com/emails` with `RESEND_API_KEY`.
    - Dispatches user confirmation welcome email and founder instant alert (`purneshwar.dev@gmail.com`).
  - **Automatic Secondary Fallback (Brevo REST API):**
    - Whenever Resend returns a non-2xx status code (e.g. HTTP 422 unverified domain sandbox restriction or daily quota limit) or encounters an error, the system automatically catches it and retries delivery via `POST https://api.brevo.com/v3/smtp/email`.
    - Authenticated via `api-key: process.env.BREVO_API_KEY`, using sender `{ name: "ValidatorVc", email: process.env.BREVO_SENDER_EMAIL }` and recipient `{ email }`.
    - Zero Node-only dependencies: 100% native Edge `fetch()`.
    - Diagnostic logging records which provider succeeded (`resend` vs `brevo-fallback`) without exposing sensitive API keys.
  - **Zero-Drop Guarantee:** Email provider errors, quota limits, or network timeouts never fail a waitlist signup or return HTTP errors to the client.
- **Preloader Session-Aware Instant Reveal (<200ms):**
  - Session tracking via `sessionStorage.getItem('validatorvc_preloader_seen')`.
  - When returning or reloading within the same session, the Preloader is skipped and immediately dispatches `preloaderComplete`.
  - Hero left column copy, Mascots/Yashi canvas, and CTA reveal immediately (~200ms) with zero dark "VALIDATE" reload flash.
- **Data Privacy & Leak Prevention:**
  - Never leak stack traces, database schemas, or environment variable names to client responses. Error responses are sanitized generic messages (`"Unable to process waitlist request. Please try again."`).

---

### 2.9 Cloudflare Pages Production Build & Deploy Pipeline (Strictly ZERO Vercel)

- **Strict Zero Vercel Mandate:**
  - The entire repository, build pipeline, Edge functions, and production infrastructure run 100% on Cloudflare Pages / Workers.
  - No proprietary Vercel deployment dependencies, `@vercel/*` proprietary runtimes, or Vercel platform hooks are permitted.
- **Next.js 15 Cloudflare Adapter Architecture:**
  - Standardized on **OpenNext Cloudflare (`@opennextjs/cloudflare` + `wrangler.jsonc`)**, the official modern Cloudflare deployment architecture for Next.js 15 App Router.
  - Eliminates deprecated `@cloudflare/next-on-pages` Edge-only restrictions and peer-dependency conflicts.
  - Workerd execution environment configured via `wrangler.jsonc` with `compatibility_date: "2025-02-15"` and `nodejs_compat` runtime flag.
  - Compiles the Next.js App Router and dynamic API routes (`/api/waitlist`) directly into `.open-next/worker.js` while emitting static assets to `.open-next/assets`.
- **Cloudflare Pages / Workers Build Settings:**
  - **Framework Preset:** None / Next.js (OpenNext)
  - **Build Command:** `npx @opennextjs/cloudflare build` (or `npm run build:cloudflare`)
  - **Build Output Directory:** `.open-next`
  - **Node.js Compatibility:** `NODE_VERSION: 20.x` or `22.x`
- **Required Production Environment Variables (Cloudflare Dashboard):**
  - `NEXT_PUBLIC_SUPABASE_URL`: Public Supabase REST URL (`https://<project-ref>.supabase.co`).
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Public client anon key for browser Supabase SDK.
  - `SUPABASE_SERVICE_ROLE_KEY`: Secret service-role key for backend edge route operations (Server-only / Secret).
  - `TURNSTILE_SECRET_KEY`: Cloudflare Turnstile secret key for server `/siteverify` validation (Secret).
  - `NEXT_PUBLIC_TURNSTILE_SITE_KEY`: Cloudflare Turnstile public site key for client widget.
  - `RESEND_API_KEY`: Primary transactional email API key (`re_...`) (Secret).
  - `BREVO_API_KEY`: Secondary fallback transactional email API key (`xkeysib-...`) (Secret).
  - `BREVO_SENDER_EMAIL`: Sender email address registered in Brevo (`purneshwar.dev@gmail.com`).
  - `NEXT_PUBLIC_ASSET_BASE_URL`: Optional custom R2 or CDN asset delivery base URL.
- **Tier-2 CI/CD & Automated Security Gates:**
  1. **GitHub Security & CI Gate (`.github/workflows/security-ci.yml`):**
     - Free, private-repo-compatible CI security gate executing `npm ci`, strict TypeScript type-checking (`npx tsc --noEmit`), production vulnerability auditing (`npm audit --omit=dev --audit-level=high`), and secret leak pattern detection across `src/` on push and PR to `main`. Replaces GHAS-gated CodeQL for private repos on GitHub Free tier.
  2. **Supabase Free-Tier Keep-Alive (`.github/workflows/supabase-keepalive.yml`):**
     - Automated cron workflow executing every 3 days (`cron: "0 0 */3 * *"`) via GitHub Actions.
     - Pings `${{ secrets.SUPABASE_URL }}/rest/v1/` with `apikey: ${{ secrets.SUPABASE_ANON_KEY }}` to prevent Supabase's 7-day inactivity project pause on the Free Tier.
  3. **Secret Scan & Zero-Leakage:**
     - Enforces zero hardcoded credentials, `.env.local` exclusions, and automated entropy scanning before tagging releases.
