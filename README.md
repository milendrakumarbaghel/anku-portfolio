# Ankita Rajpoot · Developer Portfolio

A cinematic portfolio for Ankita Rajpoot, a PHP and Laravel backend developer. Midnight Obsidian pairs Ankita's preserved original portraits and restrained 3D glass effects with a clear account of her production backend work, technical skills, featured projects, and conceptual backend architecture walkthrough.

## Project status

Phases 00 through 12 and Phase 13 deployment preparation are complete and verified locally. See [the development roadmap](DEVELOPMENT_ROADMAP.md) for verification details.

Pending explicit user authorization:

- Git commits, pushes, and live Vercel deployment.
- Optional publication of an authorized public email address or downloadable résumé in `src/data/contact.js` (currently kept `null` by policy).
- Final `<link rel="canonical">` and `public/robots.txt` `Sitemap:` entries once the public domain is chosen.

## Run locally

Use Node.js 22.13 or newer in the 22.x line, or Node 24+. The repository's `.nvmrc` pins Node `22.23.2`. From the repository root:

```sh
nvm use
npm ci
npm run dev
```

If the pinned Node version is missing, run `nvm install` first. Open the localhost URL printed by Vite (`http://localhost:5173`). The development-only design system preview is available at `/?design-system`.

For a local production preview:

```sh
npm run build
npm run preview
```

| npm command            | Purpose                                                                     |
| ---------------------- | --------------------------------------------------------------------------- |
| `npm ci`               | Install the exact dependency tree from the lockfile in a clean checkout.    |
| `npm run dev`          | Start Vite with React Fast Refresh on localhost.                            |
| `npm run build`        | Produce optimized static assets and third-party license notices in `dist/`. |
| `npm run preview`      | Serve the most recent production build locally.                             |
| `npm run lint`         | Check JavaScript, JSX, React Hooks, and Fast Refresh boundaries.            |
| `npm run format`       | Format application, configuration, test, and roadmap files with Prettier.   |
| `npm run format:check` | Report formatting differences without writing files.                        |
| `npm test`             | Run unit and component tests with Vitest and Testing Library.               |
| `npm run test:watch`   | Run Vitest in interactive watch mode.                                       |
| `npm run test:e2e`     | Run end-to-end Playwright browser tests against `vite preview`.             |

## Stack and compatibility

The manifest pins direct versions and `package-lock.json` records the resolved tree.

| Area              | Versions and decisions                                                                                                                                                                                                                                                                                    |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React and Vite    | React and React DOM `19.3.1` with a single `StrictMode` root. Vite `8.4.2` and `@vitejs/plugin-react` `6.3.1`.                                                                                                                                                                                            |
| Styles            | Tailwind CSS and `@tailwindcss/vite` `4.3.5` using CSS-first `@theme` tokens (`src/styles/globals.css` imported first in `src/main.jsx`), `clsx` `2.1.1`, and `tailwind-merge` `3.7.3`.                                                                                                                   |
| 3D                | `three` `0.187.0`, `@react-three/fiber` `9.8.2`, `@react-three/drei` `10.7.9`, `@react-three/postprocessing` `3.2.2`, and `postprocessing` `6.39.6`. The Architecture scene projects HTML labels through `src/scenes/shared/LabelSync.jsx` in the main React tree.                                        |
| Animation         | `gsap` `3.15.1` (with `ScrollTrigger`), `@gsap/react` `2.1.2`, `motion` `15.0.2`, and `lenis` `1.3.30` synchronized through GSAP's ticker.                                                                                                                                                                |
| Interface & Icons | `lucide-react` `1.91.0` and `simple-icons` `16.40.0` (CC0-1.0 brand paths).                                                                                                                                                                                                                               |
| Quality & Testing | `eslint` `10.17.0`, `@eslint/js` `10.0.1`, `eslint-plugin-react-hooks` `7.1.1`, `eslint-plugin-react-refresh` `0.5.8`, `globals` `17.15.0`, `prettier` `3.10.2`, `vitest` `5.1.2`, `@testing-library/react` `16.3.3`, `@testing-library/dom` `10.4.2`, `jsdom` `31.2.0`, and `@playwright/test` `1.65.0`. |

Vite bundles `three-vendor` as a separate lazy chunk (~305 kB gzipped) that is never fetched when WebGL is unavailable (`?no-webgl`) or reduced motion is enabled. `SkillsScene` and `ArchitectureScene` defer loading until scrolled near the viewport. Fiber 9.8.2 emits an upstream `THREE.Clock` deprecation warning internally with Three.js 0.187; project code does not instantiate `THREE.Clock`.

Hero and Skills share `TechTile`, which draws the marks as inline SVG and the labels as HTML. Their sharpness is independent of the WebGL budget. The 3D renderer caps pixel density at 2× on desktop and allows up to 3× on compact screens (480px or narrower). Constrained devices and scenes under sustained frame pressure drop to a 1.5× cap. Skills uses one orbital phase to keep its buttons and selection beams aligned. Hover or keyboard focus holds the buttons in place.

Vite outputs bundled third-party license notices to `dist/third-party-licenses.md`, and self-hosted font notices reside in `src/assets/fonts/OFL.txt`.

## Repository structure

```text
public/
  icons/         ankita.png (192×192 circular face portrait for the favicon and site branding)
  images/        og-preview.png (social sharing card)
  robots.txt     crawler policy
references/      private local prototype, résumés and original photos (gitignored)
src/
  assets/        fonts/ (WOFF2 + OFL.txt)  images/ (optimized WebP portrait derivatives)
  components/    ui/  common/  layout/  animations/  effects/  three/
  config/        theme.config.js  animation.config.js  scene.config.js
  data/          résumé-backed portfolio content & contact publication gates
  dev/           development-only design-system & material preview (excluded from prod)
  hooks/         reusable hooks (focus trap, active section, scene quality, simulation)
  providers/     MotionPreferencesProvider (Lenis + MotionConfig + reduced motion)
  scenes/        lazy-loaded Three.js scenes (hero/, skills/, architecture/, shared/)
  sections/      Preloader/ Navbar/ Hero/ About/ Achievements/ Skills/ Experience/
                 Projects/ Architecture/ Education/ Contact/ Footer/
  styles/        globals.css  tokens.css  typography.css  fonts.css  animations.css
  utils/         cn.js  device.js  scroll.js  simulation.js
tests/
  unit/          simulation state machine & résumé data integrity tests
  components/    Testing Library section & dialog interaction tests
  e2e/           Playwright desktop, mobile, fallback, accessibility & SEO specs
vercel.json      Vercel static build & security/cache headers configuration
```

## Deployment preparation (Vercel)

This application is a pure static frontend build with no backend API, database, or environment variables required.

### Build settings

- **Framework Preset:** Vite
- **Install Command:** `npm ci`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Node.js Version:** `22.x` (matching `.nvmrc`) or `24+`
- **Environment Variables:** None required

`vercel.json` sets security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) and immutable cache headers (`Cache-Control: public, max-age=31536000, immutable`) for hashed `/assets/*` bundles.

### Steps to deploy (when authorized)

1. Confirm whether a public email address or downloadable résumé PDF should be added to `src/data/contact.js` (and `public/` if a résumé PDF is approved).
2. Import the repository into Vercel (or link via `vercel` CLI after authorization) using the build settings above.
3. Attach the custom domain in Vercel Project Settings → Domains and verify automatic HTTPS provisioning.
4. Once the final canonical URL is known:
   - Add `<link rel="canonical" href="https://<domain>/" />`, `og:url`, and absolute `og:image` / `twitter:image` URLs in `index.html`.
   - Generate `public/sitemap.xml` and add `Sitemap: https://<domain>/sitemap.xml` to `public/robots.txt`.

### Production verification checklist

- Verify `dist/` excludes `references/` PDFs, prototype images, and raw portrait PNGs.
- Verify `/`, `/icons/ankita.png`, `/images/og-preview.png`, and `/robots.txt` return HTTP 200.
- Verify anchor navigation (`#about`, `#skills`, `#experience`, `#projects`, `#architecture`, `#education`, `#contact`), case-study dialogs, architecture simulation, reduced-motion mode, and `?no-webgl` fallback on the deployed URL.
- Inspect browser console for zero runtime errors.

## Planning documents

- [AGENTS.md](AGENTS.md) — Repository instructions and phase boundaries
- [GOALS.md](GOALS.md) — Objectives, initial scope, and non-goals
- [PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md) — Section requirements and résumé baseline
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) — Midnight Obsidian tokens and art direction
- [ANIMATION_PLAN.md](ANIMATION_PLAN.md) — Choreography, ownership, quality tiers, and fallbacks
- [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) — Phase deliverables and verification records
