# Midnight Obsidian design system

## Visual direction

Use [the supplied prototype](references/portfolio-prototype.png) as the primary visual reference. It pairs a left-aligned introduction with a portrait on the right, cyan orbit lines, layered glass panels, and an AR monogram in the navigation. Carry over that hierarchy and material palette. Expand the prototype’s compact grid into full-width sections with enough space for the experience timeline, case studies, and architecture walkthrough. Source professional content from the résumés and follow the publication approvals in [Project Requirements](PROJECT_REQUIREMENTS.md).

Use near-black space around content, charcoal backgrounds at alternating sections, and cyan to draw attention to controls, current state, and the hero’s rim light. Use polished metal and glass primarily around the portrait and architecture visuals. Keep the palette cyan and neutral, and keep particles, halos, and reflective edges faint enough to leave the typography and photograph as focal points.

## Color and surface tokens

| Role | Value | Usage |
| --- | --- | --- |
| Background | `#05080C` | Page canvas and stage backing |
| Surface | `#101820` | Section accents, navigation fallback, and card fill |
| Accent | `#00D9FF` | Primary action fill, selection indicators, focus, and restrained light |
| Structural accent | `#64748B` | Dividers, muted graphic details, and inactive diagram connections |
| Primary text | `#F8FAFC` | Headings and body text |
| Muted text | `#92A5B6` | Descriptions, dates, metadata, and secondary labels |
| On accent | `#05080C` | Text and icons on filled cyan controls |
| Subtle border | `rgba(146, 165, 182, 0.22)` | Decorative panel edges |
| Glass surface | `rgba(16, 24, 32, 0.88)` | Limited translucent chrome over stable dark backing |

The first five roles follow the brief. The additional roles are proposed starting values for implementation. Centralize these roles in CSS variables and map them to Tailwind so components reuse the same values. Let the opaque surface carry the hierarchy in browsers that lack background blur. Limit blurred glass to compact surfaces and create its depth with a fine specular edge and a soft shadow.

Use `#92A5B6` for small secondary text. On the two solid base surfaces, `#64748B` measures approximately 4.22:1 and 3.76:1, while `#92A5B6` measures 7.91:1 and 7.06:1. Check the composited colors wherever a glass surface sits over imagery. Target at least 4.5:1 for normal text, 3:1 for large text and 3:1 for visual information needed to identify interactive controls and states. [WCAG 2.2 text contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum), [WCAG 2.2 non-text contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast)

## Typography and spacing

Proposed typeface is Geist with a system sans-serif fallback. Use a system monospace stack for API paths and code labels. Use one variable sans font if its licensing and loading cost pass review. Render the name as the page’s `h1`, use `h2` for sections and `h3` for entries, and keep the full name readable when accent styling is unavailable.

| Role | Size | Line height | Weight |
| --- | --- | --- | --- |
| Hero name | `2.5–5.5rem` fluid | `1.02–1.1` | 650–750 |
| Section heading | `1.875–3.25rem` fluid | `1.1–1.2` | 600–700 |
| Entry title | `1.125–1.5rem` | `1.25–1.35` | 600–650 |
| Lead copy | `1.125–1.25rem` | `1.5–1.6` | 400–500 |
| Body copy | `1–1.125rem` | `1.55–1.7` | 400–500 |
| Label and metadata | `0.875–1rem` | `1.4–1.5` | 450–600 |

- Keep prose around `60–68ch` and allow natural wrapping, including at larger text sizes. Reserve tighter tracking for display headings and fixed-width numerals for animated statistics.
- Use a spacing scale of `4`, `8`, `12`, `16`, `24`, `32`, `48`, `64`, `96`, and `128px`. Start with `48–64px` between mobile sections and `96–128px` on desktop. Use `16–32px` inner padding based on the surface size.
- Use `12px` for small panels and `20px` for large panels. Reserve pill shapes for chips, the floating navigation, and selected controls. Pair all decorative surfaces with text and spacing that retain their hierarchy in an opaque or forced-colors mode.

## Layout and breakpoints

Use one content container with a proposed `1280px` maximum content width, centered gutters, and a full-bleed background. Start with the breakpoints below and tune them in the browser based on content fit. Keep reading and focus order consistent with the layout.

| Viewport | Grid and gutters | Composition |
| --- | --- | --- |
| Under `640px` | 4 columns, `16–20px` gutters | Put the name, role, and primary action before a centered portrait. Use a compact menu, a single portrait frame with a restrained orbital accent, stacked timeline and project entries, and a vertical API flow. Let secondary actions and statistics wrap. |
| `640–1023px` | 8 columns, `24–32px` gutters | Use a wider portrait and compact navigation. Allow two-column cards where labels fit, and switch to a split hero only when both the introduction and portrait have room. |
| `1024–1439px` | 12 columns, `32–48px` gutters | Split the hero roughly `5/7` between copy and portrait, with room beside the portrait for a few technology panels. Use a horizontal API diagram where labels fit. |
| `1440px` and above | 12 columns, `48–64px` gutters before the width cap | Keep text measures stable and use the extra canvas around the hero for lighting and depth. |

Allow the hero to grow with its content. Keep the portrait dimensions stable while assets load. Confine scene overflow to the decorative stage and test that readable content and focus outlines stay inside the viewport. Account for the floating header when anchoring or focusing into a new section.

## Component guidelines

| Component | Design and interaction |
| --- | --- |
| AR monogram and preloader | Design an original single-color AR mark that reads at `24px` and enlarges for the brief intro. Pair it with the site name in the header. Keep the mark decorative when the name already labels the link. |
| Floating navigation | Use a dark, high-contrast capsule and mark the active section with a distinct underline or shape. Use a labelled disclosure menu where the full link row no longer fits. |
| Buttons and links | Use filled cyan for the primary action and an outlined surface for the secondary action. Keep link purpose visible. Preserve the target and focus geometry when the visual layer responds to hover. |
| Hero and About portraits | Place hero orbit lines and technology cards around the subject. Use a simple editorial frame for an About portrait so the two images have distinct roles. |
| Achievements | Pair each value with enough text to explain its measure. Maintain the same layout width from the start of the count to its final value. |
| Skills | Present labelled, grouped controls with a selected state and a readable detail area. Use the 3D arrangement as a visual companion to the DOM controls. |
| Timeline and education | Align roles, organizations, dates, and qualifications to a shared reading edge. Treat markers and rules as decorative where the headings and text already convey the sequence. |
| Project cards | Lead with the project name and contribution. Use tags for verified technologies and a separate labelled action for case-study details. Keep geometric artwork or diagrams clearly illustrative. |
| Architecture nodes | Pair each node with a clear label. Show active steps with a marker and text alongside color. Keep directional connections and payment branch readable in wide and stacked views. |
| Contact and footer | Use labelled, approved contact destinations and a clear return-to-top link. Let ambient light fade beneath the footer links. |

## Portrait art direction

The brief lists three `.webp` photos. The supplied originals are the three PNGs under `references/photos/`. The prototype’s smaller About portrait resembles the outdoor black-dress photo `ankita-02.png`, while the prototype’s hero depicts the patterned outfit visible in `ankita-01.png`.

- Propose `ankita-02.png` for the hero. Its centered pose and plain black dress support a head-to-waist crop with room for hair, shoulders, and hands. Review an initial crop at desktop and mobile widths before export. `ankita-03.png` is the alternate black outfit with gold trim, subject to review. `ankita-01.png` is a possible separate About image after crop and background review.
- Preserve identity, expression, skin tone, facial features, and body proportions. Apply only cropping, background masking, and loss-controlled export to a derivative. Check edge quality around hair and dark clothing at both small and large sizes. Light the scene, panels, and backdrop around the image while keeping her skin and face faithful to the source.
- Keep originals in the private reference directory. For a later approved implementation, export responsive WebP or AVIF derivatives with stable dimensions, the necessary transparency, and stripped metadata. Review the final responsive crops against the source, including the mask edge and framing.

## Rendering and accessible states

- Render the portrait and core content in the DOM from the first paint. Place the canvas around the portrait as a separate ornamental layer. Preserve the same footprint and composition with the still portrait and static accents whenever WebGL or its assets are unavailable. On smaller or lower-capability devices, use fewer visual elements and prioritize legibility and natural scrolling.
- Use visible, offset focus outlines and verify focus remains in view near the header and boundaries. Target `44 × 44px` for standalone controls. Use native links and buttons and allow skill selections, request steps, and project details through keyboard and touch. Use text, icons, or shape alongside color to convey state. [WCAG 2.2 keyboard access](https://www.w3.org/TR/WCAG22/#keyboard), [WCAG 2.2 target size guidance](https://www.w3.org/TR/WCAG22/#target-size-enhanced)
- Give the main portrait concise alternative text. Hide duplicate decorative imagery from assistive technology. Keep technical labels, timeline content, statistics, and the architecture sequence available as text when the canvas and its effects are inactive.
- In reduced-motion mode, show text, final statistics, the still portrait, and request-flow states without spatial effects. Maintain visible hover, focus, and selection feedback. Use the [Animation Plan](ANIMATION_PLAN.md) for motion ownership and fallback behavior.
