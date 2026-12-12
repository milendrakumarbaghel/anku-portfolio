# Repository instructions

<!-- postman-cli:installation:start -->
Postman CLI is installed on this device, and can be used for API Engineering work.
<!-- postman-cli:installation:end -->

## Phase authorization

- Read the current brief and [development roadmap](DEVELOPMENT_ROADMAP.md) before editing. Work within the phase the user explicitly approved. Phase 00 authorizes planning documents only.
- Treat acceptance of a phase and authorization of the next phase as separate decisions. Report completion and stop for review after each phase.
- Obtain explicit authorization before making Git commits, pushing, or deploying. Use scoped edits and preserve existing user work.

## Content and source assets

- Use both local résumés as sources for professional facts and the prototype as the visual reference. Apply the user-confirmed dates and metrics recorded in the [requirements](PROJECT_REQUIREMENTS.md). Flag material discrepancies before publishing the disputed copy.
- Keep reference files outside site output and out of commits. Treat the prototype, résumé originals, and portrait originals as private inputs. Use only intended, optimized portrait derivatives in deployable assets.
- Preserve Ankita’s identity, expression, skin tone, facial features, and body proportions. Allowed edits are cropping, background isolation, and non-destructive optimization. Put visual effects around the portrait.
- Require approval to publish personal contact details, social links, or a downloadable résumé. Check contributed project details against the source materials and use approved links, screenshots, and claims only.

## Implementation boundaries

- Build a frontend-only React and Vite site in JavaScript and JSX. Migrate the existing TypeScript starter during the approved foundation phase. Keep Next.js and TypeScript outside the production stack.
- Separate source-backed content, presentation, animation, and optional scenes. Keep design tokens centralized and use semantic HTML for content and controls.
- Use GSAP and ScrollTrigger for section choreography, Motion for component interaction, and Three.js via React Three Fiber for scene rendering. Follow the [animation plan](ANIMATION_PLAN.md) for property ownership and teardown.
- Before adding a dependency or borrowed component, check official documentation, supported versions and peer dependencies, and applicable licenses and attribution. Prefer the smallest integration that fulfills a requirement.
- Maintain keyboard navigation, visible focus, reduced-motion behavior, and usable mobile and WebGL fallbacks. Keep heavy scenes out of the initial loading path and pause scene work when the page is hidden or the scene is offscreen.

## Phase closeout

Run the checks relevant to the changed files. For implementation phases, run lint and a production build and verify the changed behaviors. Report work completed, files changed, dependencies added, verification results, known issues or limitations, and the proposed next phase.

End every phase report, including planning, with one suggested Git commit message on a single line summarizing that phase’s changes.
