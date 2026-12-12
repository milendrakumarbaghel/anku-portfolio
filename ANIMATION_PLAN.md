# Animation plan

Phase 00 · Planning

Use the prototype’s cyan orbital rings, layered glass panels, and illuminated API paths as motion cues. Give the portrait and career story room to breathe across distinct sections. The original portrait anchors the hero, with light, particles, and reflections confined to surrounding layers. Section content, labels, and controls are rendered as accessible HTML before enhancement.

## Engine ownership

| Owner | Responsibility | Boundary |
| --- | --- | --- |
| CSS and SVG | Base layout, first-paint composition, static fallbacks, focus indicators, and simple color and border transitions | Use CSS for these properties on elements that also have interactive motion. Keep resting styles usable before animation starts and after teardown. |
| GSAP and ScrollTrigger | Intro choreography, section entrances, timeline progress, and writing normalized scroll progress to scene inputs | Own scroll-bound transforms and opacity on dedicated outer DOM wrappers and SVG stroke progress where used. Pass progress to Three.js through a mutable reference. |
| Motion | Menu open and close, buttons, skill selection, project disclosure, and other local state transitions | Own interaction transforms and layout on inner DOM elements. Use a dedicated inner layer for magnetic displacement on fine pointers. |
| Three.js and React Three Fiber | Scene lighting, geometry, camera interpolation, materials, and GPU particles | Apply sampled scroll and pointer values to scene properties in the render loop. Keep high-frequency inputs in refs and use React state for user-visible selections. Evaluate a small shader for the orbital highlight or data stream after profiling the standard materials. |
| React Three Drei | Selective scene helpers for environment lighting and reusable geometry or materials | Evaluate helpers against the project’s scene budget. Reuse environment assets and keep the first paint independent of their load. |
| React Three Postprocessing | A restrained highlight pass on the full-quality hero if profiling supports it | Preserve legibility with the base lighting alone. Compare visual quality and frame cost with the pass enabled and disabled. |
| Lenis | Optional smoothing for eligible pointer and wheel scrolling | Maintain one frame driver with GSAP, synchronize scroll progress with ScrollTrigger, and preserve normal document scrolling and native touch in the fallback. |

Separate page motion from component transforms with nested layers. For example, GSAP moves the project card’s entrance wrapper, Motion handles the surface response, and CSS gives its link a focus ring. Keep the portrait in a stable image layer between the background and foreground orbital elements. Preserve the subject’s features, skin tone, expression, and proportions through masking, camera framing, and lighting review.

## Section choreography

| Section | Planned interaction and animation | Compact and static behavior |
| --- | --- | --- |
| 1. Preloader | Brief AR monogram stroke reveal and a handoff into the hero through opacity and clipping. Show the sequence once per page load when appropriate. Skip it on deep links so the requested section is immediately reachable. | Show the opening composition immediately in reduced motion and when the intro is interrupted. |
| 2. Floating navigation | Reveal the bar with the intro. Highlight the current section as it becomes active. Motion handles mobile menu disclosure. | Use an explicit disclosure button, current-section state, and native anchors. Restore focus to the trigger when closing via Escape. |
| 3. 3D hero | Reveal the heading, supporting copy, and actions in order. Unmask the cropped portrait and bring layered rings, floating holographic technology cards, and glass surfaces into place. Cursor input shifts reflections and peripheral lighting. Scroll progress drives a subtle camera move and the scene’s exit. | On phones, lead with the name, role, and primary action. Center the portrait below them with one ring and room to scroll on short screens. Render the still portrait and ring before canvas readiness and in fallback states. |
| 4. About | Reveal the supporting photograph with a short clip animation and stagger the copy after the section title. | Place the image and copy in reading order. Use a short entrance on eligible devices and show the full image and text immediately in static mode. |
| 5. Achievements | Reveal the three evidence-backed statistics together with a brief, once-only visual count and accent rule. Provide final values and units as stable accessible text. | Show final values immediately in static mode. Keep every value visible when an entrance is interrupted or skipped. |
| 6. Technical skills | Present buttons or chips grouped by category. Activate a skill by click, tap, or keyboard to update its detail. On the full tier, use an in-view orbit scene to highlight the selected cluster while keeping the controls in a stable HTML layout. | Use a wrap layout or stacked groups with inline details. Keep the selection and information available in every tier. |
| 7. Experience | Draw the timeline spine as entries enter the viewport, followed by subtle reveals of employer, role, dates, and contributions. | Keep the latest role first, with a static spine when scrolling effects are unavailable. |
| 8. Featured projects | Stagger cards on entry. Give the card surface gentle perspective feedback on fine pointers and use an explicit control to reveal case-study content. | Surface project names and summaries at rest. Make case-study controls work with tap and keyboard, with instant disclosure in static mode. |
| 9. Backend architecture | Trace the selected request through connected SVG paths, highlighting the current stage and displaying its explanation. Offer a play control and direct stage selection. | Use a vertical path and an ordered list of stages. Support direct selection and instant state changes independent of SVG animation. |
| 10. Education | Give each qualification a brief shared reveal with its institution and dates. | Show the same credentials in a single readable column with immediate content in static mode. |
| 11. Contact and social links | Reveal the contact row as it enters view. Apply restrained magnetic feedback to the primary action with fine-pointer input. | Use stable touch targets and explicit focus indicators. Render approved destinations as ordinary links. |
| 12. Footer | Draw a subtle data line as the footer enters. Use a native back-to-top destination with enhanced scrolling only when eligible. | Use a static line and a visible keyboard-accessible back-to-top control. |

## Architecture demo

Use a fictional order lookup to illustrate a Laravel request. Show the client sending the request, the API routing and validating it, business logic requesting a record, the database returning results, and the API sending a response. A selectable payment-status branch shows how business logic can consult a gateway before returning the result. Simulate both paths locally with fictional data.

Play advances through the ordered stage descriptions and runs a short GSAP-driven SVG path animation between them. Selecting a stage stops the current run and moves to that stage. Provide pause, resume, and replay while the sequence is active or completed. Keep connector animation decorative. Expose control state and the current stage through HTML, with a concise completion announcement when appropriate. In static mode, offer Previous and Next alongside direct stage selection and update the descriptions and highlights instantly.

## Runtime quality and accessibility

| Tier | Composition and activation |
| --- | --- |
| Full | Lazy-load the hero canvas when needed. Use a capped device pixel ratio, layered rings, limited particles, and lighting chosen for measured frame cost. Enable the skills orbit and postprocessing selectively after profiling. |
| Lightweight | On constrained devices or sustained frame pressure, lower render resolution, cut particle count and glass samples, and remove postprocessing. Use a shallower camera move and a compact skill layout. Choose touch interactions independently from GPU quality. |
| Static | Show the designed CSS, SVG, and image composition first. Keep it active after a canvas import or context failure and when reduced motion is enabled. Preserve every section and control, including project disclosure, skill selection, manual request stages, and navigation. |

- Keep the intro independent of fonts, canvas, and texture loading. Give it a bounded duration and a skip path. Keep focus stable during the handoff and let the first interaction complete or skip the sequence.
- Animate continuous effects only while their section and page are visible. Keep one scene actively rendering at a time. Use demand rendering where the scene rests, and downgrade effects before sustained frame pressure affects scrolling or input.
- Use a live reduced-motion preference. When it changes, stop active motion, reset decorative transforms, reveal content, and switch to native scrolling. Provide a clear playback control for any moving material that starts automatically and lasts more than five seconds. Avoid flashes and keep motion coupled to user intent.
- Keep orbital particles, reflections, cursor lighting, and progress trails out of the accessibility tree. Use named controls, clear focus styles, accessible menu state, stable text, and a logical tab order. Ensure all actions work on touch and with the keyboard.
- Preserve anchor targets, the back button, direct hashes, skip-link focus, and browser scroll restoration. Apply header offsets to sections and test the same navigation with smoothing active and disabled.
- Scope GSAP hooks and ScrollTriggers to their section and media conditions. Revert timelines, disconnect observers, remove pointer and visibility listeners, and deregister the Lenis frame callback on teardown. Refresh scroll measurements after fonts and layout settle. Dispose of owned Three.js textures, materials, geometry, render targets, and postprocessing resources when the relevant scene is retired.

## Verification in implementation phases

1. Establish a repeatable baseline on a capable desktop, a mobile device, and a representative constrained device. Capture hero and full-page scroll traces and record browser, viewport, device pixel ratio, frame time, loading behavior, and active scene quality. Target 60 fps on capable devices and choose tier thresholds from measurements.
2. Test first paint and scroll on cold load, with a delayed canvas chunk, with WebGL disabled, and after simulated context loss. Verify that content and links remain available and that the layout stays stable during enhancement.
3. Test breakpoint changes, touch rotation, hidden and restored tabs, repeated navigation, and hot reload. Check for duplicate frame callbacks or listeners, stale section triggers, unexpected scroll positions, and retained GPU resources.
4. Complete every interaction with keyboard and touch, including menu dismissal, case-study access, skill selection, playback, and direct stage selection. Check deep links and back-to-top with and without Lenis.
5. Verify the reduced-motion experience on first load and after a runtime preference change. Confirm that headings and final statistic values stay visible and that the architecture flow remains understandable without moving graphics.

Confirm version compatibility, documented APIs, and licenses for the chosen tools and any adapted motion pattern before integration. Record visual and performance results in the corresponding implementation phase.
