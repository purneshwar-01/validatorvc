# Workspace Rules & Agent Guidelines

## 1. Skill Discovery Pre-Feature Requirement
Before starting any new feature phase, architectural implementation, technical specification, or major refactor:
1. **Mandatory Skill Check**: The agent MUST check `find-skills` (`npx skills find "<topic>"`) to verify if a dedicated, battle-tested, high-install specialized skill exists for the task.
2. **Evaluation & Adoption**: If an optimal specialized skill exists that elevates implementation quality, security, performance, or domain fidelity, evaluate and install it (`npx skills add <package> -y`) before authoring any code.
3. **Skill Hierarchy Adherence**: Always adhere to the design, performance, TypeScript strictness, and architectural standards established in the installed workspace skills.

## 2. Docs-First Change Control Protocol (Mandatory)
Strict documentation precedence and change control must be maintained across all project phases:
1. **Evaluation Gate**: Whenever a new feature, replacement, architectural shift, or code change is proposed that conflicts with or adds to `docs/`, first evaluate whether it is technically and strategically sound across four axes:
   - **Cost**: Does it stay strictly within free-tier quotas and prevent runaway egress/API costs?
   - **UX & Accessibility**: Does it uphold 60fps kinetic interaction, WCAG AA/AAA contrast, and intuitive user delight?
   - **Performance**: Does it preserve sub-second initial load, LCP < 1.2s, INP < 100ms, and graceful 2D/reduced-motion fallbacks?
   - **Scope Integrity**: Does it respect phase boundaries without speculative premature abstractions?
2. **Docs-First Sequence**: If approved, update the affected `docs/` files FIRST (`00_MASTER_ROADMAP.md`, `01_PRD_PRODUCT_REQUIREMENTS.md`, `02_TRD_TECH_ARCHITECTURE.md`, `03_DESIGN_SYSTEM.md`, `04_DATABASE_SCHEMA.sql`, `05_FREE_TIER_LIMITS_AND_SCALING.md`, `06_ANTIGRAVITY_BUILD_PROMPTS.md`) before writing or modifying any application or UI code.

## 3. Mandatory 2-Tier Post-Implementation Security & Bug-Fix Gate
To eliminate security vulnerabilities, secrets leakage, and regression bugs, every code change MUST pass through two explicit verification tiers:

### Tier 1: After Every Build Step (Local, Fast)
Before advancing from one implementation prompt or feature step to the next:
1. **Agent Skill Audits**: Run `/cc-skill-security-review`, `/cloudflare-security-audit`, `/007`, `/find-bugs`, and `/ponytail-review` against all modified files.
2. **Secret Leak Detection**: Run `trufflehog` (or verified regex entropy scanner) across modified diffs to ensure no API keys, tokens, or credentials are leaked.
3. **Static Application Security Testing (SAST)**: Run `semgrep` (or local SAST rule check) against all changed endpoints and components.
4. **Zero-Defect Enforcement**: All discovered vulnerabilities, OWASP violations, or logic bugs MUST be fixed immediately before proceeding.

### Tier 2: Phase-End & Pre-Deploy Gate (Comprehensive, Heavy)
Before tagging a release, merging to `main`, or deploying to production:
1. **GitHub Actions CodeQL**: Maintain `.github/workflows/codeql.yml` (`github/codeql-action`) executing deep semantic security scanning on push and pull requests.
2. **Staging Pentest Review**: Run `KeygraphHQ/shannon` (autonomous web penetration testing harness) against the staging deployment to verify API perimeter defense, CSRF/CORS integrity, and Cloudflare WAF/Turnstile configurations before going live.

## 4. Implementation Integrity & Asset Standards
- Do not produce speculative application code, Next.js boilerplate, or UI components before PRD, TRD, and Roadmap specifications are finalized and approved.
- Strictly adhere to verified workspace assets (`public/brand/logo-static.jpg`, `public/brand/logo-intro.mp4`, `public/brand/yashi-hero.png`).
- **Dark Mode Logo Handling**: Wrap `public/brand/logo-static.jpg` in a clean rounded badge (`border border-border/40 bg-surface/80 rounded-lg p-1`) or apply dark-surface masking so there is zero harsh white rectangle in Dark Mode (`#09090B`).
- **Preloader Non-Blocking Cap**: Play `public/brand/logo-intro.mp4` for exactly 2.9s and transition to the Hero immediately upon completion (session-aware, plays once per session).
- **Yashi 2.5D Presentation**: Hero section features 2.5D mouse-parallax with `public/brand/yashi-hero.png` and a floating avatar pill on scroll, eliminating heavy WebGL runtimes and cold-load lag.
- **Zero-Cost Mini-Sandbox**: In Phase 1, the Raycast-style 1-line idea sandbox uses 3–4 curated clickable presets with instant client-side mock validation output, incurring ₹0 in LLM or scraping costs.
- Always consult the dedicated skills (such as `vercel-react-best-practices`, `tailwind-4-docs`, `shadcn`, `gsap-scrolltrigger`, `supabase-postgres-best-practices`, `cloudflare-pages`, `cloudflare-workers`, `cloudflare-r2`, and `ui-ux-pro-max`) during implementation.

## 5. Kokonut UI

This project installs components from Kokonut UI, a shadcn/ui registry.
The registry is set in components.json as "@kokonutui".

- Before building an animated or interactive component from scratch, check
  Kokonut UI: https://kokonutui.com/llms.txt lists every component with a
  one-line description.
- Install with the shadcn CLI, never by pasting code:
  `npx shadcn@latest add @kokonutui/<name>`
  It writes components/kokonutui/<name>.tsx and installs its dependencies.
- Installed components are project code. Edit them in place rather than
  wrapping them.
- Any docs page is available as Markdown, with the full source, by adding
  .md to its URL, e.g. https://kokonutui.com/docs/buttons/particle-button.md

