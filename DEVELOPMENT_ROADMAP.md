# Development Roadmap

Complete and review each phase independently. Begin the next phase only after the user explicitly authorizes it. Git commits, pushes and deployment each require explicit authorization for that action.

## Phase 00 — Planning

**Deliverables**

- Inspect the repository, the visual prototype, both résumés and the available portrait originals.
- Prepare the seven planning documents and record missing references, source discrepancies and decisions that need review.

**Acceptance criteria**

- The seven requested Markdown documents are present and agree on scope, content sources, design direction, animation responsibilities and phase boundaries.
- The plan records that the repository already contains a React/Vite TypeScript starter with a lockfile and installed dependencies. The build script currently invokes TypeScript before Vite. Application files, manifests and the lockfile stay outside the Phase 00 change set.
- The reference inventory identifies `portfolio-prototype.png`, both named résumé PDFs and the three `ankita-01.png`, `ankita-02.png` and `ankita-03.png` portraits. The three corresponding `.webp` reference paths specified in the brief are missing.
- Verify document links, Markdown whitespace and repository status. Leave implementation and publishing for separately authorized work.

## Phase 01 — JavaScript foundation and private asset boundary

**Deliverables**

- Convert the existing Vite starter to JavaScript and JSX. Update the `index.html` entry, `src/main.tsx`, `src/App.tsx`, and `vite.config.ts` together. Move ESLint coverage to JS and JSX, replace the `tsc -b` build step, remove obsolete TypeScript tooling, and configure Tailwind CSS and the design tokens.
- Establish component, content, animation and asset boundaries. The existing `references/` directory is untracked and absent from `.gitignore`. Add an ignore rule, keep originals out of public assets and the build output, and define a separate path for optimized photo derivatives.
- Check official installation guidance, runtime requirements, peer dependencies and licenses for the packages introduced in this phase. Perform the same checks for libraries, copied UI snippets, fonts and other assets when their integration phase is authorized.

**Acceptance criteria**

- The app starts and previews using JavaScript and JSX. The build and lint scripts pass without a TypeScript compilation step.
- The production output contains a minimal responsive shell and excludes private reference material and personal contact details.
- Dependency choices are recorded with upstream guidance, compatible versions and applicable license or attribution obligations. Add packages as their work is authorized and needed.

## Phase 02 — Content and responsive page structure

**Deliverables**

- Reconcile the two résumés into a structured source for employment, achievements, technical skills, project contributions and education. Resolve factual discrepancies with the user before publishing the affected claims.
- Create the semantic page structure with a static hero portrait and monogram, navigation, About, achievements, skills, experience, the six cases, architecture explanation, education, contact area and footer. Use Lucide React for interface icons where they help explain controls or status.
- Review how the black-outfit original crops for desktop and mobile. Prepare only the selected derivatives with non-destructive cropping, optional background removal and responsive image optimization.

**Acceptance criteria**

- Professional claims, case study contributions and education are traceable to the résumés or a user correction. Project scope and outcomes remain faithful to what those sources substantiate.
- The supplied photographs' source files are untouched. Review derivatives against the originals for face, skin tone, expression and body proportions. Approved public contact fields and social URLs are explicitly confirmed, and any still awaiting approval are omitted.
- Static content works with keyboard and touch, clear focus, sensible reading order, and layouts that fit phone, tablet, laptop and wide desktop viewports without horizontal overflow.
- The architecture explanation is understandable as a static, illustrative flow and uses fictional data.

## Phase 03 — Cinematic hero and scroll storytelling

**Deliverables**

- Build the AR monogram preloader, floating navigation and lazy-loaded Three.js portrait composition with React Three Fiber and Drei. Add glass and metal materials, orbitals, pointer lighting and camera motion, with a restrained React Three Postprocessing pass where profiling supports it.
- Add the GSAP and ScrollTrigger storytelling timelines and Lenis integration according to the animation plan. Use Motion for the mobile menu. Introduce reduced motion and quality tiers alongside the enhanced experience.

**Acceptance criteria**

- The static hero renders promptly. The 3D enhancement loads independently, and a long load, failure or WebGL context loss leaves the portrait and navigation usable.
- Verify keyboard access through initial load, native anchors and scrolling, touch layouts, reduced motion and WebGL-disabled operation. The preloader releases the page even when 3D fails.
- Verify one owner per animated property, correct cleanup on remount and resize behavior. Offscreen or hidden-tab rendering pauses as planned, and reentry restores the experience without starting duplicate loops.

## Phase 04 — Skills, case studies and architecture interaction

**Deliverables**

- Add the interactive skills universe, experience and statistics reveals, featured case interactions, animated request flow, magnetic controls and footer details.
- Use Motion for component states, GSAP and ScrollTrigger for page timelines, and Three.js for scene work. Select any parts from React Bits, Aceternity UI, Magic UI, Animate UI, Motion Primitives or UIverse only where they fit the project and their source and license have been verified.

**Acceptance criteria**

- Case details and skill information are discoverable by keyboard, touch and pointer. The front-end request visualization can be followed with static labels and controls even when motion is disabled.
- Verify play, pause, resume, replay, and direct step selection for the illustrative request and payment-status branch. Both flows stay local to the browser and support manual navigation with reduced motion.
- Verify small screens and reduced-motion behavior, focus movement for any dialogs or expanded content, and usability of navigation and contact information without hover.

## Phase 05 — Production readiness and review

**Deliverables**

- Review visual consistency against the prototype and design system, then tune the portrait assets, rendering quality, scroll effects and production bundle.
- Validate accessibility, browsers, privacy, source accuracy and fallback behavior in a local production preview. Record the test devices, conditions and remaining limitations.

**Acceptance criteria**

- Lint and production build pass. Check representative phone, tablet, laptop and desktop layouts in Chromium, Safari and Firefox as available, including touch, reduced motion and a forced WebGL fallback.
- Profile scroll and 3D interaction on a representative capable device against the 60 FPS target. Check that lower-quality presets remain usable on constrained hardware, and report frame-rate, loading and bundle results with the test conditions.
- Audit keyboard flow, focus visibility, text contrast, asset loading and unresolved console errors. Confirm the build contains only approved public photos, content and contact channels. Check that the original résumé PDFs and other private references are absent from the output.
- Deliver the production-readiness report for user review. Any publishing action has its own authorization.

## Phase handoff

After each implementation phase, report completed work, files changed, dependencies added, verification results, known limitations and the proposed next phase. Run lint, build and phase-specific checks with the existing toolchain where applicable. Report checks that could not be run and their blockers.

**Proposed next phase** is Phase 01, JavaScript foundation and private asset boundary, after review of the planning documents.
