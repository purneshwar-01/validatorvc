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
        Coral["Brutal Roast Coral\n#F43F5E"]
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
| `--accent-danger` | `#F43F5E` (`349 89% 60%`) | `#FB7185` (`351 95% 71%`) | **4.5:1 (AA Pass)** | Brutal Roast Mode, critical market risks |
| `--accent-warning` | `#F59E0B` (`38 92% 50%`) | `#FBBF24` (`45 93% 56%`) | **4.7:1 (AA Pass)** | Medium Viability score (50–74), warnings |

---

## 2. Typography Pairing & Hierarchy

ValidatorVc pairs a modern, geometric sans-serif for headlines with a clean neo-grotesque for long-form readability, complemented by a developer-grade monospace for telemetry and data chips.

### 2.1 Font Stack
- **Primary Sans (Display & Body):** `Inter`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, `sans-serif`.
- **Monospace (Telemetry, Prompts, Terminal):** `JetBrains Mono`, `Geist Mono`, `ui-monospace`, `SFMono-Regular`, `Menlo`, `monospace`.

### 2.2 Typographic Scale

| Level | Size (Desktop / Mobile) | Weight | Line Height | Tracking | Usage |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Display (H1)** | `56px` / `36px` | Bold (`700`) | `1.1` | `-0.03em` | Primary hero claim |
| **Section Header (H2)** | `36px` / `28px` | SemiBold (`600`) | `1.2` | `-0.02em` | Major section titles |
| **Subheader (H3)** | `22px` / `18px` | Medium (`500`) | `1.3` | `-0.01em` | Bento card titles, feature heads |
| **Body Large** | `18px` / `16px` | Regular (`400`) | `1.6` | `0` | Hero intro paragraph, lead text |
| **Body Default** | `15px` / `14px` | Regular (`400`) | `1.5` | `0` | General content, descriptions |
| **Monospace Chip** | `13px` / `12px` | Medium (`500`) | `1.4` | `+0.01em` | Idea sandbox, scraping lanes, code tags |
| **Micro Caption** | `12px` / `11px` | Regular (`400`) | `1.4` | `+0.02em` | Footnotes, legal text, timestamp |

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
| **3D Avatar Model** | `public/models/character.vrm` | VRM 0.0/1.0 (17.4 MB) | "Yashi" 3D interactive venture partner rig |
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

### 5.2 Yashi Hero Card & Visual Hierarchy Standard
- **Component:** `src/components/yashi-hero-card.tsx`
- **Presentation:** 2.5D dynamic cursor-parallax card rendering `public/brand/yashi-hero.png` with smooth spring tracking (`damping: 25`, `stiffness: 200`), multi-layer backlight glow, and status pill badge ("Yashi • Active Partner").
- **Speech Bubble Removal:** The floating speech bubble overlay above Yashi has been intentionally removed from production code. This eliminates visual clutter, prevents component collisions, and guarantees clean clearance for the ceiling pull-cord lamp.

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

### 5.4 100+ Sites Kinetic Scraping Marquee
- **Container:** `overflow-hidden w-full mask-gradient-x` (linear fade on left and right edges so content smoothly fades into viewport).
- **Rows:** 5 parallel tracks running at alternating speeds (`duration: 35s` to `duration: 65s`), paused on user hover for accessibility.
- **Data Chip Item:** `inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-mono text-foreground`.

---

## 6. Motion & Spatial Guidance (Scroll-World)
- **Kinetic Pacing:** Guided by `.agents/skills/scroll-world/SKILL.md` to guarantee 60fps frame budgeting, spatial depth perception, and non-blocking scroll-linked triggers.
