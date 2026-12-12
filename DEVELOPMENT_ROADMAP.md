# Development Roadmap

Complete and review each phase independently. Begin the next phase only after the user explicitly authorizes it. Git commits, pushes and deployment each require explicit authorization for that action.

Phases 00 and 01 are complete. **Phase 01 is awaiting review.** The Phase 01 brief expands the original milestones into the sequence below, with the design system as the next proposed step.

## Phase 00 — Planning

**Deliverables**

- Inspect the repository, the visual prototype, both résumés and the available portrait originals.
- Prepare the seven planning documents and record missing references, source discrepancies and decisions that need review.

**Acceptance criteria**

- The seven requested Markdown documents are present and agree on scope, content sources, design direction, animation responsibilities and phase boundaries.
- The plan records that the repository already contains a React/Vite TypeScript starter with a lockfile and installed dependencies. The build script currently invokes TypeScript before Vite. Application files, manifests and the lockfile stay outside the Phase 00 change set.
- The reference inventory identifies `portfolio-prototype.png`, both named résumé PDFs and the three `ankita-01.png`, `ankita-02.png` and `ankita-03.png` portraits. The three corresponding `.webp` reference paths specified in the brief are missing.
- Verify document links, Markdown whitespace and repository status. Leave implementation and publishing for separately authorized work.

## Phase 01 — Project initialization and development foundation

**Deliverables**

- Convert the existing Vite starter to JavaScript and JSX. Update the `index.html` entry, `src/main.tsx`, `src/App.tsx`, and `vite.config.ts` together. Move ESLint coverage to JS and JSX, replace the `tsc -b` build step, remove obsolete TypeScript tooling, and configure Tailwind CSS and the design tokens.
- Establish component, content, animation and asset boundaries. Ignore `references/`, keep originals out of public assets and the build output, and define a separate path for optimized photo derivatives.
- Check official installation guidance, runtime requirements, peer dependencies and licenses for the packages introduced in this phase. Perform the same checks for libraries, copied UI snippets, fonts and other assets when their integration phase is authorized.

**Acceptance criteria**

- The app starts and previews using JavaScript and JSX. The build and lint scripts pass without a TypeScript compilation step.
- The production output contains a minimal responsive shell and excludes private reference material and personal contact details.
- Dependency choices are recorded with upstream guidance, compatible versions and applicable license or attribution obligations. Verify the animation stack in a temporary browser test and remove the harness afterward.

**Verification record**

- Converted the root starter to React with JSX, StrictMode, Tailwind CSS 4, Vite aliases, ESLint, and Prettier. See the [setup and compatibility notes](README.md#stack-and-compatibility).
- The six original references had entered Git history by the start of Phase 01. They were removed from the index, preserved locally, and excluded from future tracking. The dev server returned HTTP 403 for each original.
- A temporary Chromium test verified GSAP timeline completion, ScrollTrigger registration, Motion rendering, Lenis cleanup, a Fiber WebGL2 canvas with Drei and postprocessing, and teardown under StrictMode. The test observed Fiber's upstream `THREE.Clock` deprecation and a driver warning during pixel readback. The temporary scene was removed.
- The foundation screen passed responsive browser checks from 320 to 1440 CSS pixels. It loads without WebGL or animation engines.

## Phase 02 — Design System & Frontend Foundation

**Deliverables**

- Establish reusable typography, color, spacing, layout, and control styles from the [design system](DESIGN_SYSTEM.md). Check font licensing, loading cost, and the final muted text color.
- Establish the shared motion preferences, fallback behavior, and lifecycle conventions required by the [animation plan](ANIMATION_PLAN.md).

**Acceptance criteria**

- Demonstrate keyboard focus, readable contrast, touch targets, reduced motion, and responsive layouts without horizontal overflow from phone to wide desktop.
- Reusable primitives share the same tokens and remain independent of heavy scene code.

## Phases 03–11 — Section delivery and motion

Each row is a separate approval and review milestone. Match professional claims to the [résumé-backed content baseline](PROJECT_REQUIREMENTS.md#professional-content-baseline). Review each section on keyboard, touch, and pointer devices and in reduced-motion mode.

| Phase | Deliverable                    | Acceptance criteria                                                                                                                                                                                                                                         |
| ----- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 03    | Preloader and navbar           | The AR intro is skippable and bounded. Deep links reach their destination. The mobile menu supports keyboard navigation and restores focus on dismissal.                                                                                                    |
| 04    | Cinematic hero                 | Review the black-outfit portrait crop against the original on desktop and mobile. Preserve facial features, expression, skin tone, and proportions. A still portrait and navigation remain usable through delayed loading, WebGL failure, and context loss. |
| 05    | About and achievements         | Use an approved supporting portrait and verified copy. Statistics expose their final values to assistive technology and associate production scale with Bettor Fantasy.                                                                                     |
| 06    | Technical skills universe      | Keyboard, touch, and pointer users can select skills. Every group has readable HTML content with the scene disabled.                                                                                                                                        |
| 07    | Experience timeline            | Display verified titles, date ranges, and contributions, with the latest role first and an accurate account of the transition to project lead.                                                                                                              |
| 08    | Featured projects              | All six case studies are accessible, with clear focus movement for expanded content and verified technology labels and outcomes.                                                                                                                            |
| 09    | Backend architecture           | Verify play, pause, resume, replay, and direct step selection for the request and payment-status branch. Use fictional data, local simulation, and an equivalent text flow.                                                                                 |
| 10    | Education, contact, and footer | Verify both degrees, dates, and institutions. Include only approved public contact channels and downloads. Test return-to-top navigation.                                                                                                                   |
| 11    | Advanced animations            | Tune GSAP, ScrollTrigger, Motion, Lenis, and 3D transitions with one owner per animated property. Verify cleanup, native scrolling fallbacks, hidden-tab pauses, and offscreen rendering behavior.                                                          |

## Phase 12 — Optimization and testing

**Deliverables**

- Review visual consistency against the prototype and design system, then tune the portrait assets, rendering quality, scroll effects and production bundle.
- Validate accessibility, browsers, privacy, source accuracy and fallback behavior in a local production preview. Record the test devices, conditions and remaining limitations.

**Acceptance criteria**

- Lint and production build pass. Check representative phone, tablet, laptop and desktop layouts in Chromium, Safari and Firefox as available, including touch, reduced motion and a forced WebGL fallback.
- Profile scroll and 3D interaction on a representative capable device against the 60 FPS target. Check that lower-quality presets remain usable on constrained hardware, and report frame-rate, loading and bundle results with the test conditions.
- Audit keyboard flow, focus visibility, text contrast, asset loading and unresolved console errors. Confirm the build contains only approved public photos, content and contact channels. Check that the original résumé PDFs and other private references are absent from the output.
- Deliver the production-readiness report for user review. Any publishing action has its own authorization.

## Phase 13 — Deployment

After explicit deployment approval, publish the reviewed build to the agreed destination. Verify the live page, navigation, approved assets, and privacy boundaries. Record the release location and verification results.

## Phase handoff

After each phase, report completed work, files changed, dependencies added, verification results, known limitations and the proposed next phase. Run lint, build and phase-specific checks with the existing toolchain where applicable. Report checks that could not be run and their blockers. End the report with a suggested one-line Git commit message summarizing the phase’s changes.

**Proposed next phase** is Phase 02, Design System & Frontend Foundation, after Phase 01 review and explicit authorization.
