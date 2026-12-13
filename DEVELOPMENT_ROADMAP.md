# Development Roadmap

Complete and review each phase independently. Git commits, pushes, deployment, and publishing personal email or downloadable résumé files each require explicit user authorization.

Phases 00 through 12 and Phase 13 deployment preparation are complete and verified locally. Live deployment, Git commits/pushes, and optional publication of direct email or a downloadable résumé remain gated pending explicit authorization.

## Phase 00 — Planning

**Deliverables**

- Inspect the repository, the visual prototype, both résumés and the available portrait originals.
- Prepare the seven planning documents and record missing references, source discrepancies and decisions that need review.

**Acceptance criteria**

- The seven requested Markdown documents are present and agree on scope, content sources, design direction, animation responsibilities and phase boundaries.
- The plan records that the repository already contains a React/Vite TypeScript starter with a lockfile and installed dependencies.
- The reference inventory identifies `portfolio-prototype.png`, both named résumé PDFs and the three `ankita-01.png`, `ankita-02.png` and `ankita-03.png` portraits. The three corresponding `.webp` reference paths specified in the brief are missing.
- Verify document links, Markdown whitespace and repository status.

**Status:** Complete.

## Phase 01 — Project initialization and development foundation

**Deliverables**

- Convert the existing Vite starter to JavaScript and JSX. Update `index.html`, `src/main.jsx`, `src/App.jsx`, and `vite.config.js`. Move ESLint coverage to JS and JSX, replace the `tsc -b` build step, remove obsolete TypeScript tooling, and configure Tailwind CSS and design tokens.
- Establish component, content, animation and asset boundaries. Ignore `references/`, keep originals out of public assets and build output, and define a separate path for optimized photo derivatives.
- Check official installation guidance, runtime requirements, peer dependencies and licenses for the packages introduced.

**Acceptance criteria**

- The app starts and previews using JavaScript and JSX. Build and lint scripts pass without TypeScript compilation.
- Production output excludes private reference material and personal contact details.
- Dependency choices are recorded with upstream guidance, compatible versions and license notices.

**Verification record**

- Converted the root starter to React 19.3.1 with JSX, StrictMode, Tailwind CSS 4.3.5, Vite 8.4.2 aliases, ESLint 10.17.0, and Prettier 3.10.2.
- The six original references were removed from Git tracking, preserved locally in `references/`, and denied by the Vite dev server (HTTP 403) and excluded from `dist/`.
- Automated test scripts (`test`, `test:watch`, `test:e2e`) and `tests/` were added with Vitest 5.1.2 and Playwright 1.65.0.

**Status:** Complete.

## Phase 02 — Design System & Frontend Foundation

**Deliverables**

- Centralized Midnight Obsidian color, typography, spacing, radius, shadow, glow, animation, and 3D scene tokens in `src/styles/` and `src/config/`.
- Reusable UI, layout, animation, visual effect, and Three.js wrapper components (`Button`, `MagneticButton`, `IconButton`, `GlassCard`, `GlowCard`, `SpotlightCard`, `TiltCard`, `InteractiveCard`, `Badge`, `TechBadge`, `SectionHeading`, `AnimatedText`, `AnimatedCounter`, `GradientText`, `Tooltip`, `Divider`, `Skeleton`, `LoadingSpinner`, `Container`, `Section`, `ResponsiveGrid`, `SectionBackground`, `FadeIn`, `RevealText`, `ScrollReveal`, `StaggerContainer`, `StaggerItem`, `Parallax`, `Magnetic`, `AnimatedBorder`, `AnimatedBeam`, `FloatingElement`, `AmbientGlow`, `NoiseTexture`, `GridBackground`, `Spotlight`, `FloatingParticles`, `GradientOrb`, `LazyScene`, `SceneCanvas`).
- Centralized GSAP + ScrollTrigger, Motion (`MotionPreferencesProvider`), Lenis smooth scrolling synchronization, and development-only `DesignSystemPreview` (`/?design-system`).

**Verification record**

- Fixed CSS import order in `src/main.jsx` so `@import 'tailwindcss'` and `@layer theme, base, components, utilities` precede component/section styles.
- Verified keyboard focus indicators, touch targets, `prefers-reduced-motion` support, and `LazyScene` WebGL fallback / pause on offscreen and hidden tab.

**Status:** Complete.

## Phases 03–11 — Section delivery and motion

| Phase | Deliverable                    | Status & Verification Record                                                                                                                                                                                                                                                                                                                 |
| ----- | ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 03    | Preloader and navbar           | Complete. Portrait fades in as six shards form a hexagon (`MAX_DURATION = 3200ms`). Skippable via button/pointer/key, guarded by `sessionStorage`, skipped on deep links and reduced motion. Floating capsule navbar with active section tracking, always-on animation mode (no play/pause toggle), and focus-trapped mobile menu.           |
| 04    | Cinematic hero                 | Complete. Left-aligned identity/copy with stylized cartoon Hero cutout (`ankita-hero-cutout-560.webp` / `360.webp`) styled from `ankita-02.png` with transparent backdrop isolation, framed by WebGL rings, glass shards, request and response panels, and five floating SVG technology tiles. A static ring fallback shares the same tiles. |
| 05    | About and achievements         | Complete. Asymmetric layout with stylized cartoon About derivative (`ankita-about.webp`) styled from `ankita-01.png`, first-person résumé biography, four achievement counters (`4+`, `50K+`, `7`, `1 → 10`) with WebKit-compatible gradient rendering, and four strength cards.                                                             |
| 06    | Technical skills universe      | Complete. Interactive faceted 3D core, three SVG tracks, seven keyboard-accessible technology buttons, synchronized selection beams, category filters, skill list and detail panel. `OrbitFallback` supplies a static SVG core when needed.                                                                                                  |
| 07    | Experience timeline            | Complete. Reverse-chronological timeline (`Elegant MicroWeb` April 2024–Present; `Defenzelite` October 2021–March 2024 with developer-to-lead progression), scroll-drawn spine, active nodes, and accessible `All responsibilities` toggles.                                                                                                 |
| 08    | Featured projects              | Complete. Editorial hierarchy for all six résumé projects (`Bettor Fantasy` featured, `TaTracker`, `SoulGreen`, `Employee Management System`, `Oncofix`, `RRCT`), conceptual SVG illustrations, and focus-trapped `CaseStudyDialog` with persistent `Prev`/`Next` navigation and `Escape` dismissal.                                         |
| 09    | Backend architecture           | Complete. Conceptual 8-node isometric 3D visualization (`ArchitectureScene`), 5 selectable workflows including `Payment Workflow`, play/pause/resume/replay/next/prev/reset/direct step selection, component inspector, code snippets, and responsive wide/vertical SVG fallbacks (`ArchitectureDiagram`).                                   |
| 10    | Education, contact, and footer | Complete. Verified RGPV MCA (`July 2023 – June 2025`) and Makhanlal Chaturvedi BCA (`July 2018 – June 2021`), contact section with verified LinkedIn link and location (email and résumé download gated), animated footer wordmark, dynamic copyright year, and back-to-top links.                                                           |
| 11    | Advanced animations            | Complete. Single property ownership across GSAP ScrollTrigger, Motion, Lenis, and R3F; replaced Drei `<Html>` secondary React roots with zero-allocation projected DOM overlay (`LabelSync`) to keep WebGL scene cleanup error-free; fixed `RevealText` descender clipping and staged Hero 3D mount after DOM entrance.                      |

**Status:** Complete.

## Phase 12 — Optimization and testing

**Deliverables & Verification**

- **Lint & Format:** `npm run lint` and `npm run format:check` pass cleanly across all source, config, and test files.
- **Unit & Component Tests (`npm test`):** 15/15 Vitest tests pass across `tests/unit/simulation.test.js`, `tests/unit/data.test.js`, and `tests/components/portfolio.test.jsx`.
- **End-to-End Tests (`npm run test:e2e`):** 6/6 Playwright E2E specs pass in headless Chromium (SwiftShader WebGL), verifying preloader skip/persistence, Hero and Skills WebGL, Skills filtering, orbit spacing, beam alignment, keyboard selection, Experience toggle, CaseStudyDialog focus/Escape, Architecture play/pause/step/reset, Back-to-top, always-on animations (no navbar play/pause toggle), OS `prefers-reduced-motion`, `?no-webgl` fallback, mobile menu focus trap, zero horizontal overflow across all 10 viewports (`2560px`, `1920px`, `1440px`, `1280px`, `1024px`, `768px`, `430px`, `390px`, `375px`, `320px`), SEO tags, and private reference protection.
- **Cross-Browser & Fallbacks:** Verified in Chromium 158 (with SwiftShader WebGL) and WebKit 27.2 (with WebGL active and zero page errors). Firefox could not be tested locally because the Playwright Firefox binary is not installed in this environment.
- **Performance & Accessibility (Lab Preview):**
  - Chromium WebGL lab audit: LCP `356ms`, CLS `0.0002`, zero missing image `alt` attributes, zero unsafe `target="_blank"` links, `1` `<h1>` and `8` `<h2>` landmarks, and clean recovery on simulated `webglcontextlost` (`data-scene-state="unavailable"` with static fallback visible).
  - `?no-webgl` mode transfers zero Three.js/scene chunks (`three-vendor` omitted). `SkillsScene` and `ArchitectureScene` defer until scrolled near viewport.
  - Headless SwiftShader CPU-emulated WebGL measured ~5.1 FPS (expected software-rasterizer bound; real hardware GPU frames rely on `PerformanceMonitor` adaptive `lightweight` fallback).

**Status:** Complete.

### Follow-up — Icon and animation clarity

- Hero and Skills use a shared glass tile with an inline SVG mark and an HTML label. The tile stays in place through WebGL startup, quality changes and fallback. Lucide controls share a consistent stroke weight at small sizes.
- Skills has seven separate orbital slots and holds the orbit during pointer hover or keyboard focus. The Architecture camera and diagrams leave space for the outer nodes and labels.
- Chromium checks sample 72 angles at each of the ten widths above. They verify tile separation, stage bounds and the selected beam endpoint. Additional checks cover high-density desktop and mobile rendering and simulated context loss.
- In Playwright WebKit 27.2 on macOS, the 390 × 844 mobile viewport at 3× density recorded 60–61 animation frames per second over five one-second warm-cache samples, up from 43–45 before optimizing the tile motion. This measures local browser frame callbacks on an emulated phone viewport. Physical handset performance varies.
- The portrait source assets and approved profile content are unchanged.

## Phase 13 — SEO, production build, and deployment preparation

**Deliverables**

- Configured `index.html` with the theme color, Open Graph and Twitter card metadata using `/images/og-preview.png` (composed from Ankita's approved Hero portrait derivative), and résumé-accurate JSON-LD `Person` structured data.
- Replaced the AR monogram with a circular crop of Ankita’s face framed by a thin cyan rim. The favicon, navbar, mobile menu, preloader and footer share the same 192×192 PNG (`public/icons/ankita.png`).
- Added `public/robots.txt`, `public/images/og-preview.png`, and `vercel.json` (build config, security headers, immutable asset cache headers).
- Verified `npm run build` produces `dist/` without `references/` files or unapproved contact details.
- Documented Vercel deployment instructions, canonical URL / sitemap setup once the final domain is known, and production verification checklist in `README.md`.

**Status:** Preparation complete. Live external deployment, Git commits, and Git pushes require explicit user authorization.
