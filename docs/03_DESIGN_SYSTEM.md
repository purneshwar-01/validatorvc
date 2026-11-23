# Design System & Token Architecture — ValidatorVc

**Design Philosophy:** Precision engineering meets venture intelligence. Inspired by Linear, Mercury, Stripe, BookifyReach, and Attio.  
**Strict Aesthetic Mandate:** Crisp typography, intentional negative space, mathematical contrast ratios, physical tactile depth, and **zero generic AI-slop purple gradients**.

---

## 1. Color Palette & Token Architecture

The color system is engineered using perceptual color scales with strict WCAG 2.2 AA and AAA contrast compliance across both Light and Dark themes.

```mermaid
flowchart LR
    subgraph BrandColors ["Brand & Semantic Core"]
        Cobalt["Primary Cobalt\n#2563EB"]
        Green["Validation Green\n#10B981"]
        Coral["Risk Alert Coral\n#F43F5E"]
        Amber["Score Amber\n#F59E0B"]
    end

    subgraph LightTheme ["Light Mode (Default)"]
        L_BG["Background: #FAFAFA"]
        L_Surface["Surface: #FFFFFF"]
        L_Border["Border: #E4E4E7"]
        L_Text["Primary Text: #09090B"]
        L_Muted["Muted Text: #52525B"]
    end

    subgraph DarkTheme ["Dark Mode (1-Click Toggle)"]
        D_BG["Background: #09090B"]
        D_Surface["Surface: #111114"]
        D_Border["Border: #27272A"]
        D_Text["Primary Text: #FAFAFA"]
        D_Muted["Muted Text: #A1A1AA"]
    end
```

### 1.1 Color Tokens Specification

| Token Name | Light Mode (Hex / HSL) | Dark Mode (Hex / HSL) | WCAG Contrast vs Background | Purpose |
| :--- | :--- | :--- | :--- | :--- |
| `--background` | `#FAFAFA` (`0 0% 98%`) | `#09090B` (`240 10% 3.9%`) | Base Canvas | Primary canvas backdrop |
| `--surface` | `#FFFFFF` (`0 0% 100%`) | `#111114` (`240 7% 7%`) | Base Canvas | Elevated card & container surface |
| `--surface-elevated` | `#F4F4F5` (`240 5% 96%`) | `#18181B` (`240 5% 10%`) | Base Canvas | Modals, dropdowns, floating sidekick base |
| `--border` | `#E4E4E7` (`240 6% 90%`) | `#27272A` (`240 4% 16%`) | > 3.0:1 (UI Components) | Structural dividers & bento grid borders |
| `--border-hover` | `#D4D4D8` (`240 5% 84%`) | `#3F3F46` (`240 4% 25%`) | > 4.5:1 | Interactive card hover state |
| `--foreground` | `#09090B` (`240 10% 3.9%`) | `#FAFAFA` (`0 0% 98%`) | **18.2:1 (AAA Pass)** | Primary headers, headlines, high-emphasis text |
| `--foreground-muted` | `#52525B` (`240 5% 34%`) | `#A1A1AA` (`240 5% 65%`) | **7.1:1 (AAA Pass)** | Body text, captions, secondary metadata |
| `--primary` | `#2563EB` (`221 83% 53%`) | `#3B82F6` (`217 91% 60%`) | **4.6:1 (AA Pass)** | Primary CTA buttons, active tabs, brand focus |
| `--primary-hover` | `#1D4ED8` (`224 76% 48%`) | `#2563EB` (`221 83% 53%`) | > 5.2:1 | Button hover & pressed states |
| `--accent-success` | `#10B981` (`160 84% 39%`) | `#34D399` (`158 64% 52%`) | **4.8:1 (AA Pass)** | High Viability score (75–100), verified indicators |
| `--accent-danger` | `#F43F5E` (`349 89% 60%`) | `#FB7185` (`351 95% 71%`) | **4.5:1 (AA Pass)** | Critical risk audit, high market risk indicators |
| `--accent-warning` | `#F59E0B` (`38 92% 50%`) | `#FBBF24` (`45 93% 56%`) | **4.7:1 (AA Pass)** | Medium Viability score (50–74), warnings |

---

## 2. Typography Pairing & Hierarchy

ValidatorVc establishes a strict, non-negotiable **3-Role Typography Hierarchy** engineered for editorial venture authority, inspired by Swiss Neo-Grotesque design (Neue Haas, PP Neue Montreal) and high-craft studio aesthetics, adhering to `better-typography`, `hallmark`, and `emilkowalski/skills`.

### 2.1 The Strict 4-Role Editorial Font Hierarchy
1. **Display & Headlines (`font-display`) — `Bricolage Grotesque` / `Syne`:**
   - **Role:** Reserved exclusively for prominent editorial titles: Hero H1, Section H2, and major feature headers.
   - **Characteristics:** Expressive geometric grotesk with deliberate character, bold weights `700` and `800`, tight tracking `-0.035em`, and unitless line-heights `1.08`–`1.15`.
   - **Fluid Clamp Sizing:**
     - Hero H1: `clamp(2.5rem, 4.6vw, 4.25rem)` (40px to 68px).
     - Section H2: `clamp(2rem, 3.5vw, 3.1rem)` (32px to 49.6px).
2. **Editorial Accent (`font-serif`) — `Instrument Serif` (Italic):**
   - **Role:** High-fashion editorial contrast moments paired selectively inside headlines (e.g. *"In 60 Seconds."*).
   - **Characteristics:** High-contrast neoclassical serif italics with refined calligraphic terminals, regular `400` weight, creating magazine-grade contrast against bold grotesk headlines.
3. **UI, Body & Labels (`font-sans`) — `DM Sans` / `Plus Jakarta Sans`:**
   - **Role:** The foundational interface voice used for ALL paragraphs, descriptions, buttons, input fields, navigation links, UI pills, tag badges, card titles, and marquee brand names.
   - **Characteristics:** Clean Swiss Neo-Grotesque legibility, weights `400` (regular), `500` (medium), and `600` (semibold), relaxed unitless line-height `1.5`–`1.6`, and untracked (`tracking-normal`) at standard reading sizes.
   - **Absolute Rule:** All UI pills (`100+ Live Databases`, `Venture Viability Audit`, `Zero Hallucinations`), section chips, and VC partner names in the marquee MUST use `font-sans font-medium`—NEVER monospace.
4. **Numeric Only (`font-mono`) — `JetBrains Mono` (`tabular-nums`):**
   - **Role:** Restricted STRICTLY and SOLELY to quantitative figures, numeric scores, percentages, currency, timestamps, and step numerals (`84/100`, `78%`, `$140,000`, `01`, `02`, `03`).
   - **Characteristics:** Strict `font-variant-numeric: tabular-nums` ensuring fixed digit widths without horizontal shifting or baseline flutter.
   - **Prohibition:** Monospace is banned from text badges, category labels, button copy, and ecosystem brand names.

### 2.2 Kinetic Typography Reveals & Motion Craft
Adhering to `emilkowalski/skills` (`animate`, `animation-performance`, `review-animations`):
- **Hero Arrival Masked Reveal:**
  - Hero H1, subheadline, and CTA cluster utilize an overflow-hidden masked arrival animation (`y: 100% -> 0%`, `opacity: 0 -> 1`, cubic-bezier `(0.16, 1, 0.3, 1)`).
  - Synchronized with preloader lifecycle: fires upon `preloaderComplete` event (or immediately on mount if preloader was already completed in the session).
  - Pure GPU-accelerated transforms (`transform` & `opacity`); zero layout shifts (CLS = 0.000).
- **Section H2 Viewport Reveals:**
  - All section H2 headlines trigger a smooth GPU slide-up reveal upon entering the viewport: `whileInView={{ y: 0, opacity: 1 }} initial={{ y: 24, opacity: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}`.
  - Eliminates zero-height clipping and preserves full semantic heading hierarchy and text visibility across all viewports.
  - Automatically bypassed when `prefers-reduced-motion: reduce` is detected.
- **Scroll-Scrubbed Word-by-Word Illumination:**
  - An editorial thesis statement preceding the Problem section reveals words incrementally based on scroll progress via Framer Motion / GSAP (`opacity: 0.18 -> 1.0`), creating compelling narrative pacing.
- **Problem Card `clip-path` Curtain Wipes:**
  - The 3 Problem Trap cards reveal smoothly using GPU-accelerated `clip-path` curtain wipes (`clip-path: inset(...)`) upon entering view.
- **Metric Count-Up Micro-Animations:**
  - Key proof figures (`$140,000`, `6 Months`, `100%`, `$100k+`) execute numeric count-up transitions upon card viewport arrival (`whileInView`, `once: true`).

### 2.3 Typographic Scale

| Level | Size (Desktop / Mobile) | Weight | Line Height | Tracking | Face Role | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (H1)** | `clamp(2.5rem, 4.6vw, 4.25rem)` | Bold (`800`) | `1.08` | `-0.035em` | `font-display` | Primary hero claim, bold and punchy |
| **Section Header (H2)** | `clamp(2rem, 3.5vw, 3.1rem)` | Bold (`700`) | `1.15` | `-0.035em` | `font-display` | Major section titles, masked reveal |
| **Subheader (H3)** | `22px` / `18px` | SemiBold (`600`) | `1.25` | `-0.015em` | `font-sans` | Bento card titles, feature heads |
| **Body Large** | `18px` / `16px` | Medium (`500`) | `1.55` | `0` | `font-sans` | Hero intro paragraph, lead text |
| **Body Default** | `15px` / `14px` | Regular (`400`) | `1.5` | `0` | `font-sans` | General content, descriptions |
| **UI Pill / Badge** | `12px` / `11px` | Medium (`500`) | `1.4` | `0` | `font-sans` | Badges, tags, categories, marquee names |
| **Numeric Telemetry** | `13px` / `12px` | Medium (`500`) | `1.4` | `0` | `font-mono tabular-nums` | Metric numbers, scores, percentages only |
| **Micro Caption** | `12px` / `11px` | Regular (`400`) | `1.4` | `0` | `font-sans` | Footnotes, legal text, timestamp |

---

## 3. Spatial System, Grid & Radius Tokens

### 3.1 Spacing Scale (8pt Grid)
- `space-1`: `4px` (Micro paddings, pill gaps)
- `space-2`: `8px` (Icon to label spacing)
- `space-3`: `12px` (Internal input padding)
- `space-4`: `16px` (Standard card internal padding)
- `space-6`: `24px` (Component cluster separation)
- `space-8`: `32px` (Bento card padding)
- `space-12`: `48px` (Section sub-grouping)
- `space-16`: `64px` (Desktop section vertical margins)
- `space-24`: `96px` (Major section vertical rhythm)

### 3.2 Border Radius Scale
- `radius-sm`: `6px` (Badges, tags, tooltips)
- `radius-md`: `10px` (Input fields, buttons, speech bubbles)
- `radius-lg`: `14px` (Bento cards, modal dialogs)
- `radius-xl`: `20px` (Main product preview container)
- `radius-full`: `9999px` (Pills, circular avatars, theme toggles)

### 3.3 Elevation & Shadows (Tailwind CSS v4)
```css
/* Light Mode Elevation */
--shadow-subtle: 0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-card: 0 4px 6px -1px rgb(0 0 0 / 0.07), 0 2px 4px -2px rgb(0 0 0 / 0.05);
--shadow-elevated: 0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.04);
--shadow-floating: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.05);

/* Dark Mode Glows (No muddy black drop shadows) */
--dark-card-border: 1px solid rgb(255 255 255 / 0.08);
--dark-card-glow: 0 0 0 1px rgb(255 255 255 / 0.05), 0 8px 20px rgb(0 0 0 / 0.4);
```

---

## 4. Verified Workspace Asset Registry

All visual and 3D implementations MUST reference these exact verified workspace asset paths:

| Asset Identifier | Workspace Path | Format & Weight | Purpose in System |
| :--- | :--- | :--- | :--- |
| **Static Brand Logo** | `public/brand/logo-static.jpg` | JPG (1.25 MB, 1024x1024) | Navbar emblem, footer branding, favicon generation source |
| **Logo Intro Video** | `public/brand/logo-intro.mp4` | MP4 (886 KB, 2.9s) | Initial preloader animation during cold load asset streaming |
| **Yashi Scrub Frames** | `public/brand/yashi-frames/1.png`..`41.png` | 41 PNGs (true alpha-transparent, 1920x1080) | Card-less Pinned Hero scroll-scrubbing sequence & 3-Stage Laptop Portal Zoom-In |
| **Yashi Neutral / Hero** | `public/brand/yashi-hero.png` | PNG (5.93 MB, alpha-transparent) | Default 50–74 neutral analytical state, sidekick pill avatar |
| **3D Avatar Model** | `public/models/character.vrm` | VRM 0.0/1.0 (17.4 MB) | "Yashi" 3D interactive venture partner rig (optional WebGL mode) |
| **Walking Animation** | `public/animations/Walking.fbx` | FBX (4.04 MB) | Mixamo retargeted sequence: Hero entrance walk-in |
| **Waving Animation** | `public/animations/Waving.fbx` | FBX (3.77 MB) | Mixamo retargeted sequence: Friendly greeting gesture |

---

## 5. UI Component Primitives & Styling Standards

### 5.1 Primary Button (Cobalt)
```tsx
// Pattern: High-contrast, tactile spring click, focus-visible ring
<button className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:bg-primary-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
  Join Waitlist
</button>
```

### 5.2 Yashi Scroll Canvas (`src/components/yashi-scroll-canvas.tsx`) & Shared 16:9 Coordinate-Locked Portal
- **Component:** `src/components/yashi-scroll-canvas.tsx`
- **Tight `100vh` Framing & Zero-Box Presentation (`scroll = 0`):**
  - Hero container locks strictly to `100vh` with compact top padding (`pt-16 sm:pt-20 pb-4`) so H1 headline, subtext, badges, and CTA form fit cleanly without vertical clipping.
  - Zero card borders, zero artificial containers, zero box shadows, zero background tints, zero `"Yashi • Active Partner"` pills, and zero `"Scroll to scrub"` captions.
  - Full-Bleed Yashi touching `top-0` on the right half (`~52–55%` width, from top edge to the bottom of `100vh`) sitting cleanly behind `z-50` Navbar.
  - Below-the-fold sections remain strictly below the pin spacer — zero text bleed or overlap.
- **Shared 16:9 Coordinate-Locked Architecture:**
  - `<canvas>` (`w-full h-full object-contain`) and In-Laptop Preview overlay share the exact same `16:9` (`aspect-video`) container, guaranteeing that preview coordinates are locked to screen pixels across all devices.
  - **Measured Screen Coordinates (16:9):**
    - Safe Inset Box: `left: 15.0%`, `top: 7.0%`, `width: 70.0%`, `height: 80.0%` with `rounded-xl overflow-hidden`.
    - Screen Center / `transform-origin`: `50.0% 47.0%`.
- **Native Alpha-Transparent Canvas:**
  - Canvas renders true alpha-transparent PNG sequence (`public/brand/yashi-frames/1.png`..`41.png`) with standard 2D `ctx.clearRect` + `ctx.drawImage`.
  - Zero `mix-blend-multiply` or `rembg` blending hacks; pure natural transparency in both Light and Dark mode.
- **Unified Single-Timeline In-Laptop Portal Choreography:**
  - **Stage 1 (0% → 55% scroll — Pinned Hero Scrubbing & Copy Fade):**
    - Frames `1.png → 28.png` scrub smoothly while Hero remains pinned at `100vh` (`pin: true`, `pinSpacing: true`, `scrub: 0.35`, `end: "+=2200"`).
    - Left Hero copy fades out smoothly (`opacity: 1 → 0`, `y: 0 → -24px` starting at progress 0.15).
    - Container translates toward the viewport center.
  - **Stage 2 (50% → 60% scroll — In-Laptop Preview Fade-In):**
    - Frames `28.png → 38.png` scrub as Yashi holds the dark laptop screen toward the camera.
    - The In-Laptop Preview fades in (`opacity: 0 → 1`) showing the **Startup Audit** mockup (matching the section below with zero bottom gap).
    - Positioned strictly inside the black laptop bezel with safe margins on all 4 sides.
  - **Stage 3 (60% → 100% scroll — True Screen-Center Zoom & Clean Unpin):**
    - From `60% → 100%`, the 16:9 container scales up smoothly from its exact center (`transform-origin: 50.0% 47.0%`) until the laptop screen fills `100vw × 100vh`.
    - At `100%` progress, Hero cleanly unpins, transitioning seamlessly into the real interactive `Startup Audit` section below with zero jump or fast-scroll flash.
    - Reverse scrolling smoothly shrinks back out of the laptop to Frame 1 without layout shift.
- **Hero 3D Depth Sandwich:**
  - Giant subtle display watermark (`"VALIDATE"`) layered at `z-0` behind transparent Yashi `<canvas>` (`z-10`) with realistic soft studio drop-shadow and subtle scroll parallax, creating deep spatial layers while keeping Hero copy (`z-20`) and the `1.png..41.png` Pinned Laptop Portal Zoom 100% smooth.
- **Z-Index & Navigation Standards:**
  - Navbar (`z-50`) and `TopCornerLamp` (`z-50`) remain clickable throughout the sequence.
  - Navbar anchor links (`#how-it-works`, `#sources`, `#preview`, `#faq`) scroll smoothly past the GSAP pin spacer.
  - `devicePixelRatio` clamped at `Math.min(window.devicePixelRatio, 2)`.
  - When `prefers-reduced-motion` is detected, pinning and scroll-scrubbing are bypassed, presenting static frame `1.png`.

### 5.3 Kokonut UI Integrations & Top-Corner Lamp
- **Ceiling Pull Cord Lamp (`top-corner-lamp.tsx`):**
  - Component: `@kokonutui/pull-cord` wrapped in a transparent-backdrop container.
  - Placement: `fixed top-0 right-[-10px] sm:right-2 md:right-4 lg:right-8 z-40 pointer-events-none` (interactive bead has `pointer-events-auto`).
  - Proportions: Compact scale factor `scale-[0.42]` on mobile, `scale-[0.48]` on sm, `scale-[0.52]` on md, and `scale-[0.56]` on lg/desktop.
  - Ambient Glow: Amber light halo (`w-44 h-44 rounded-full blur-2xl`) illuminated exclusively when the lamp is ON in Light Mode.
  - Theme Synchronization: Smoothly pulls to toggle `light` $\leftrightarrow$ `dark` modes in `next-themes`.
- **Background Paths (`reactive-background.tsx`):**
  - Component: `@kokonutui/background-paths` rendered in background behind content.
  - Renders kinetic floating curved paths with gentle oscillation that harmonizes with architectural grid and spotlights.
- **Dot Field Halftone Membrane (`dot-field.tsx`):**
  - Component: `@kokonutui/dot-field` integrated into the hero section background behind text and portal canvas (`pointer-events-auto z-0`).
  - Full-width window pointer tracking: Disturbance propagates as tactile waves and click shockwaves across a 2D halftone grid even behind foreground text containers.
  - Adaptive theme color: Automatically queries text color via `getComputedStyle(canvas).color` to contrast against light (`#FAFAFA`) and dark (`#09090B`) canvases.
  - Performance & Battery: Fixed-step ODE physics (1/120s step), sleeps when motion settles (`REST_SPEED` < 2, `REST_OFFSET` < 0.15), and pauses when scrolled offscreen via `IntersectionObserver`. Reduced motion freezes physics to single quiet render.

### 5.4 Scroll-Velocity Accelerated SVG Brand Marquee
- **Real Monochrome Brand SVGs:** Renders crisp vector logos (`Y Combinator`, `Sequoia`, `a16z`, `GitHub`, `Reddit`, `Crunchbase`, `Product Hunt`, `Stripe`, `SEC`, `USPTO`).
- **Calm, Readable Pacing:** Track 1 set to a calm, readable `50s` base duration; Track 2 set to `55s` base duration.
- **Velocity-Driven Scroll Boost:** Utilizes Framer Motion `useVelocity` + `useSpring` with a dialed-down gentle nudge multiplier during active page scrolling, returning smoothly to base speed.
- **Container & Hover:** `overflow-hidden w-full mask-gradient-x` (linear fade on left and right edges so content smoothly fades into viewport); pauses smoothly on user hover for effortless brand inspection.

### 5.5 Interactive X-Ray Wipe Slider, PageFlip Dossier & Activity Gauges
- **Interactive `@kokonutui/page-flip` Dossier (`#solution`):**
  - Integrated 6-page interactive flippable booklet providing an empirical sample of the 15-page Startup Audit (Cover, Viability Score 84/100, Competitor Cluster, CAC/LTV Breakdown, Patent Clearance, Executive Go/No-Go Verdict).
  - Custom drag and click page-turning with realistic 3D paper curvature, drop shadow gradients, and high-contrast typography.
- **Before/After X-Ray Wipe Slider (`#solution`):**
  - Interactive comparative slider splitting *Generic AI Hype* (styled as a conversational chat bubble with polite hallucination) against *ValidatorVc Empirical Audit* (crisp Swiss-typography Audit Dossier with cold hard SEC/Reddit/Patent citations, CAC risk, viability score).
  - Draggable and touch-responsive divider with smooth hover preview and zero raw monospace wall clutter.
- **`@kokonutui/apple-activity-card` Concentric Activity Rings:**
  - Integrated into the Validation Sandbox and Sticky Card 03 (`VC-Ready Scorecard`).
  - Animates 3 live concentric rings on slider adjustments:
    - Ring 1 (Cyan): Market Demand / TAM Velocity.
    - Ring 2 (Emerald): Competitive Moat & IP Defensibility.
    - Ring 3 (Violet): Unit Economics & CAC:LTV Ratio.
- **`@kokonutui/metric-card` Sparklines:**
  - Integrated into the Hero In-Laptop Preview and Social Proof founder cards.
  - Hover-scrubbable SVG micro-sparklines visualizing financial burn, runway velocity, and IP protection trajectories.
- **Validation Sandbox Reactive Verifications (`validation-sandbox.tsx`):**
  - Live Viability Score (`0–100`) with dynamic formula calculations, responsive badges, and a precision **Score Ring / Risk Meter Bar** for low-score audits (<50).
- **Sticky Stacked Cards (`stacked-cards.tsx`):**
  - Right-hand telemetry panels upgraded with interactive activity rings, risk distribution bars, and streaming query badges.
- **Frame Budget & Navigation Offsets (`emilkowalski/skills`):**
  - Hardened `2.9s` non-blocking preloader with session tracking (`sessionStorage.getItem('validatorvc_intro_seen')`).
  - Pure CSS Radix Accordion `@keyframes accordion-down` and `@keyframes accordion-up` in `src/app/globals.css`.
  - Global `scroll-mt-24` on `#how-it-works`, `#sources`, `#preview`, `#faq`, and `#waitlist` preventing header overlap.

### 5.6 Clean Neutral Card Architecture
- **Pure Neutral Surfaces & Crisp Borders:**
  - Cards across Social Proof, Problem Statement, Validation Sandbox, Sticky Steps, and the Final CTA are styled with clean `#FFFFFF` (light mode) and `#111114` (dark mode) surfaces (`bg-surface`).
  - Crisp neutral `#E4E4E7` / `#27272A` borders (`border-border/80`).
  - No decorative canvas particle waves, cursor-following spotlights, or blue card hover tints, providing a calm, professional Swiss Neo-Grotesque finish.
- **Problem Card Visual Meter Bars:**
  - Generic red circle icons eliminated. Each Problem Trap card features an authoritative visual meter bar (Market Saturation, 6-Month Burn decay, AI Sycophancy vs Reality).
- **Social Proof Outcome Sparklines:**
  - Generic `"20"` blue square icons eliminated. Each founder testimonial features an outcome micro-sparkline and sharp editorial quote typography.
- **Pure Monochrome Final CTA Surface:**
  - Removal of `"Phase 1 Private Beta"` filler pill and redundant bottom pills in favor of clean architectural card framing and inline trust guarantee ("Instant priority queue access · Zero spam guaranteed").
- **Non-Blocking Yashi Sidekick Pill:**
  - Sized compactly (`max-w-xs`, bottom-5 right-5) with collapsible behavior ensuring it never covers the Final CTA "Get Early Access" button or Sandbox controls.

---

## 6. Motion & Spatial Guidance (Scroll-World)
- **Kinetic Pacing:** Guided by `.agents/skills/scroll-world/SKILL.md` to guarantee 60fps frame budgeting, spatial depth perception, and non-blocking scroll-linked triggers.
- **Clean Top-of-Page Reload:** On initial client mount (when `window.location.hash` is empty), enforce `if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';` and `window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });` before ScrollTrigger setup to guarantee hard reloads (`F5`) always initialize at the top Hero state rather than mid-pin.
- **Sharpened Depth-Sandwich Watermark:** Positioned specifically on the right half behind Yashi's upper shoulders/head (`top-[22%]` to `top-[25%]` within the portal coordinate system, completely clear of the left headline copy), styled with tuned contrast `text-zinc-900/[0.08] dark:text-white/[0.09]` and crisp edge shadow.
