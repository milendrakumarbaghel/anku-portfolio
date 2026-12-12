# Ankita Rajpoot · Developer Portfolio

A cinematic portfolio for Ankita Rajpoot, a PHP and Laravel backend developer. Midnight Obsidian pairs a real portrait and restrained 3D glass effects with a clear account of her production backend work, technical skills, and featured projects.

## Project status

Phase 00 planning is complete. **Phase 01 is ready for review.** The frontend currently renders a temporary foundation screen. The next proposed milestone is Phase 02, Design System & Frontend Foundation. Each phase requires explicit authorization.

## Run locally

Use Node.js 22.13 or newer in the 22.x line, or Node 24+. The tested setup is Node 22.23.2 with npm 10.9.8. The repository's `.nvmrc` selects the tested Node version. With nvm installed, run the following from the repository root.

```sh
nvm use
npm ci
npm run dev
```

If the pinned Node version is missing, use `nvm install` first. With a compatible Node version already active, start at `npm ci`. Open the localhost URL printed by Vite. The site runs entirely in the browser and starts without private assets or environment variables.

For a local production preview, run `npm run build` followed by `npm run preview`. Vite serves the resulting `dist/` directory. Stop either local server with Ctrl+C.

| npm command            | Purpose                                                                            |
| ---------------------- | ---------------------------------------------------------------------------------- |
| `npm ci`               | Install the exact dependency tree from the lockfile in a clean checkout.           |
| `npm install`          | Reconcile dependencies when changing the manifest and update the lockfile.         |
| `npm run dev`          | Start Vite with React Fast Refresh on localhost.                                   |
| `npm run build`        | Produce optimized static assets and third-party license notices in `dist/`.        |
| `npm run preview`      | Serve the most recent production build locally.                                    |
| `npm run lint`         | Check JavaScript, JSX, React Hooks, and Fast Refresh boundaries.                   |
| `npm run format`       | Format the application, configuration, and maintained documentation with Prettier. |
| `npm run format:check` | Report formatting differences without writing files.                               |

## Stack and compatibility

The manifest pins direct versions and `package-lock.json` records the resolved tree. Recheck peer requirements before upgrading the React or Three.js packages together.

| Area           | Versions and decisions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React and Vite | React and React DOM 19.3.1 share a single StrictMode root. Vite 8.4.2 and `@vitejs/plugin-react` 6.3.1 process ES modules and JSX. [React root](https://react.dev/reference/react-dom/client/createRoot) · [Vite](https://vite.dev/guide/)                                                                                                                                                                                                                                                                                            |
| Styles         | Tailwind CSS and `@tailwindcss/vite` 4.3.5 use the Vite plugin and CSS-first `@theme` tokens. The temporary muted text color is `#94A3B8`. `clsx` 2.1.1 and `tailwind-merge` 3.7.3 are available for conditional classes. [Vite integration](https://tailwindcss.com/docs/installation/using-vite) · [Theme variables](https://tailwindcss.com/docs/theme)                                                                                                                                                                            |
| 3D             | `@react-three/fiber` 9.8.2 supports React 19 below 19.4. `@react-three/drei` 10.7.9 uses Fiber 9. `@react-three/postprocessing` 3.2.2 needs Fiber 9.7+ and a separate `postprocessing` peer. Version 6.39.6 accepts Three.js 0.168 through 0.187. The app uses Three.js 0.187.0. [Fiber](https://r3f.docs.pmnd.rs/getting-started/installation) · [Drei](https://github.com/pmndrs/drei) · [Effects](https://github.com/pmndrs/react-postprocessing) · [Peer ranges](https://github.com/pmndrs/postprocessing/blob/main/package.json) |
| Animation      | GSAP 3.15.1 includes ScrollTrigger. Use `@gsap/react` 2.1.2 for scoped cleanup, `motion/react` from Motion 15.0.2 for component states, and Lenis 1.3.30 for optional smoothing. [GSAP React](https://github.com/greensock/react) · [Motion](https://motion.dev/docs/react-installation) · [Lenis](https://github.com/darkroomengineering/lenis#gsap-scrolltrigger)                                                                                                                                                                   |
| Interface      | `lucide-react` 1.91.0 supplies named icon imports. [Lucide for React](https://lucide.dev/guide/react)                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Quality        | ESLint 10.17.0, `@eslint/js` 10.0.1, `eslint-plugin-react-hooks` 7.1.1, `eslint-plugin-react-refresh` 0.5.8, `globals` 17.15.0, and Prettier 3.10.2. ESLint 10 tracks JSX references directly and excludes Node 23 from its supported range. [ESLint 10](https://eslint.org/blog/2026/02/eslint-v10.0.0-released/) · [React Hooks](https://react.dev/reference/eslint-plugin-react-hooks) · [Prettier](https://prettier.io/docs/install)                                                                                              |

The current screen loads the UI and CSS only. Use dynamic imports for future heavy scenes. Vite resolves `three` to the root package because Drei's `stats-gl` dependency installs a nested Three.js 0.170.0. The temporary browser test verified one renderer using revision 187. Fiber currently uses the deprecated `THREE.Clock` internally. Recheck that upstream warning when revisiting the 3D stack.

Most direct packages use MIT. Preserve license and copyright notices when distributing code. GSAP and its React integration use the GSAP Standard License, `postprocessing` uses Zlib, and Lucide uses ISC with MIT notices for Feather-derived icons. Vite emits notices for bundled dependencies in `dist/third-party-licenses.md`. [GSAP terms](https://gsap.com/standard-license/) · [Postprocessing license](https://github.com/pmndrs/postprocessing/blob/main/LICENSE.md) · [Lucide licenses](https://lucide.dev/license) · [Vite build licenses](https://vite.dev/config/build-options#build-license)

## Repository structure

```text
public/          images/  models/  textures/  icons/
references/      private local prototype, résumés and photos (ignored)
src/
  assets/        images/  fonts/  icons/
  components/    ui/  common/  layout/  animations/  effects/  three/
  sections/      Hero/  About/  Skills/  Experience/  Projects/
                 Architecture/  Education/  Contact/
  scenes/        lazy-loaded 3D compositions
  shaders/       shader sources
  hooks/         reusable React behavior
  providers/     shared application context
  config/        runtime configuration
  constants/     shared values
  data/          approved portfolio content
  utils/         shared utility functions
  styles/        globals.css
  main.jsx       React entry point
  App.jsx        temporary foundation screen
```

The Vite and editor aliases map `@/` to `src/`. Keep imported production derivatives under `src/assets/` and use `public/` for files that require stable public URLs. Vite handles GLB, glTF, HDR, and KTX2 as URL assets. Import shader strings with the `?raw` suffix. [Vite asset handling](https://vite.dev/guide/assets)

## Component candidates for later phases

These are research candidates. No component code or component library was added. Prefer JSX variants. For a TSX example, remove type-only syntax and imports, verify the runtime imports, and use the existing `clsx` and `tailwind-merge` packages for any `cn` helper. Check the exact source and terms again before adoption.

- **React Bits Magnet** could inform fine-pointer feedback on buttons. Its native JSX uses React hooks. Keep Motion responsible for the interaction. The MIT + Commons Clause terms restrict resale and redistribution of the components, including ports. [Example](https://github.com/DavidHDev/react-bits/blob/main/src/content/Animations/Magnet/Magnet.jsx) · [License](https://github.com/DavidHDev/react-bits/blob/main/LICENSE.md)
- **Aceternity UI Hover Border Gradient** could inform card edges. The example uses TSX, Motion, Tailwind, and `cn`. Use as a visual reference given the restrictions on source redistribution and marketplace resale. [Example](https://ui.aceternity.com/registry/hover-border-gradient.json) · [Terms](https://ui.aceternity.com/licence)
- **Magic UI Number Ticker** could animate statistics. The TSX example uses Motion and `cn`. Keep final values in accessible text and preserve the MIT notice for adapted code. [Example](https://magicui.design/r/number-ticker.json) · [License](https://github.com/magicuidesign/magicui/blob/main/LICENSE.md)
- **Animate UI Highlight** could show the active skill. JSX consumers can use the additional `@animate-ui/react` package with Motion. Evaluate the bundle cost. MIT + Commons Clause restricts sale or redistribution of the components. [Example](https://animate-ui.com/docs/primitives/animate-ui/highlight) · [License](https://github.com/imskyleen/animate-ui/blob/main/LICENSE.md)
- **Motion Primitives Transition Panel** could support case-study disclosures. Its TSX example uses Motion and `cn`. Preserve the MIT notice when adapting. [Example](https://github.com/ibelick/motion-primitives/blob/main/components/core/transition-panel.tsx) · [License](https://github.com/ibelick/motion-primitives/blob/main/LICENCE.md)
- **UIverse Arrow Flow Button** could inform link feedback. Convert the HTML to JSX, scope the CSS, and retain Li-Deheng’s MIT notice if reused. It needs no additional runtime package. [Example and license](https://uiverse.io/Li-Deheng/shy-moth-10)

## Planning documents

| Document                                           | Purpose                                                                                                       |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| [AGENTS.md](AGENTS.md)                             | Persistent repository instructions, phase permissions, and expectations for source fidelity and verification. |
| [GOALS.md](GOALS.md)                               | Audience, objectives, initial scope, and exclusions.                                                          |
| [PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md) | Section requirements, résumé-backed content, reference inventory, and quality checks.                         |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)               | Midnight Obsidian tokens, photography, responsive layouts, and UI states.                                     |
| [ANIMATION_PLAN.md](ANIMATION_PLAN.md)             | Section choreography, animation ownership, quality tiers, fallbacks, and cleanup.                             |
| [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md)   | Proposed phases, deliverables, and acceptance criteria.                                                       |

## Reference materials

The local `references/` directory contains the prototype, two résumés, and three original portraits. The portraits are available as PNGs. The brief lists WebP paths, which are absent. The [requirements inventory](PROJECT_REQUIREMENTS.md#reference-inventory) records the exact filenames. Keep original references private and publish only the intended portrait derivatives and approved professional and contact content.

Git ignores the directory going forward. Vite denies direct development-server requests to it. The six files also exist in earlier Git history. Only `dist/` is the intended site output.
