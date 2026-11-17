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
- **Core Dependencies:**
  - `react`: `^19.0.0`
  - `react-dom`: `^19.0.0`
  - `typescript`: `^5.6.0` (Strict mode enabled, `noImplicitAny: true`, `strictNullChecks: true`).
  - `tailwindcss`: `^4.0.0` (CSS-first `@theme` syntax, eliminating legacy JS config).
  - `@radix-ui/*`: Accessible unstyled primitives for Dialog, Accordion, Dropdown, Tooltip.
  - `lucide-react`: Lightweight SVG icons.
- **Component Registry & Kokonut UI:**
  - Configured in `components.json` with `@kokonutui` namespace mapping to `https://kokonutui.com/r/{name}.json`.
  - `@kokonutui/background-paths`: Kinetic vector contour animation mounted in `src/components/reactive-background.tsx` under ambient spotlights.
  - `@kokonutui/pull-cord`: Tactile SVG hanging pull-cord lamp integrated into `src/components/top-corner-lamp.tsx`, anchored `fixed top-0 right-[-10px] sm:right-2 md:right-4 lg:right-8` with responsive scale factor `0.42`–`0.56`. Controls global `next-themes` state with zero navbar interference.
- **Animation & Motion Orchestration:**
  - `gsap`: `^3.12.5`
  - `@gsap/react`: `^2.1.1` (`useGSAP` hook for scoped cleanup and React lifecycle safety).
  - `ScrollTrigger`: Scroll-linked pinning and path interpolation for Yashi.
  - `framer-motion`: `^12.0.0` (UI micro-interactions, spring physics, modal dialog enter/exit).
  - Workspace Skill: `scroll-world` (`.agents/skills/scroll-world/SKILL.md`) for advanced scroll choreography and viewport pacing.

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

#### Performance Watchdog & 2.5D Production Implementation
- **Current Production Presentation (`src/components/yashi-hero-card.tsx`):**
  - High-performance 2.5D mouse-parallax card utilizing `public/brand/yashi-hero.png`.
  - Spring-damped cursor tracking (`useSpring` with damping: 25, stiffness: 200, mass: 0.5) driving 3D rotation (`rotateX`, `rotateY`) and dynamic backlight shadows.
  - **Speech Bubble Elimination:** The floating speech bubble overlay was cleanly removed from DOM and code to eliminate visual overlap with the ceiling corner lamp (`TopCornerLamp`) and maintain visual breathing room.
- **Device Pixel Ratio (DPR) Clamping:** Max `dpr` capped strictly at `1.5` (prevents high-DPI 4K mobile GPUs from overheating).
- **Frame Rate Watchdog (3D WebGL Pipeline):**
  An active sliding window monitors rolling frame rate over 120 consecutive frames. If average FPS drops below 20 FPS, or if WebGL context creation fails:
  1. The WebGL canvas is smoothly dismantled.
  2. The UI swaps in the optimized 2.5D high-resolution sprite card of Yashi.
  3. All functional UI and status badge interactions continue uninterrupted.
- **Accessibility:** `prefers-reduced-motion` suppresses walking entrance translations and runs stationary idle.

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
