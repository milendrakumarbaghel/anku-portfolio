# Project requirements

## Deliverable

A responsive, frontend-only portfolio for **Ankita Rajpoot**, **Backend Developer — PHP and Laravel**. The site is a single page with section anchors, visible content in semantic HTML, and effects that enhance the experience when the device supports them. Phase 00 defines the work in [the roadmap](DEVELOPMENT_ROADMAP.md).

## Reference inventory

| Requested input | Local review |
| --- | --- |
| `references/portfolio-prototype.png` | Present. Primary reference for the dark glass surfaces, cyan accents, monogram, portrait composition, and lighting. |
| `references/Ankita_Rajpoot_Resume.pdf` | Present. One page with detailed responsibilities, project contributions, technical skills, and education. |
| `references/ankita_resume.pdf` | Present. One page with a dedicated project breakdown and corroborating professional details. |
| `references/photos/ankita-01.webp` | Missing at the requested path. The supplied original is `references/photos/ankita-01.png`. |
| `references/photos/ankita-02.webp` | Missing at the requested path. The supplied original is `references/photos/ankita-02.png`. |
| `references/photos/ankita-03.webp` | Missing at the requested path. The supplied original is `references/photos/ankita-03.png`. |

Keep the originals in the private reference directory. The hero crop candidate is `ankita-02.png`, the outdoor black outfit photograph. Review the framing across viewport sizes before creating its optimized derivative. Preserve the face, skin tone, expression, and proportions. The [design system](DESIGN_SYSTEM.md) describes how to frame the portraits and place visual effects around them.

## Functional requirements

| Section | Required content and behavior |
| --- | --- |
| Cinematic preloader | Brief portrait reveal on eligible page loads. Essential content and navigation become available independent of optional assets and scene readiness. Reduced-motion mode and direct section links present the content immediately. |
| Floating navigation | Circular portrait icon, anchor links, active-section indication, a contact route, and a touch-friendly mobile menu. Anchor destinations account for the header. Opening and closing the menu have predictable focus behavior. |
| Hero | Name, role, a concise PHP/Laravel introduction, a primary link to projects, and the portrait composition with genuine real-time 3D. The static hero includes the same text and link. A résumé download requires an approved public copy. |
| About | A complementary portrait and a short account of backend work, production support, feature ownership, collaboration, and mentoring. |
| Achievements | Three clearly labeled figures covering experience, Bettor Fantasy’s production user base, and sports supported. Numbers are readable in the initial and reduced-motion states. |
| Technical skills | Interactive grouping with keyboard- and touch-accessible selection, readable labels, and a complete HTML representation of skills. |
| Experience | A reverse-chronological timeline with both employers, titles, date ranges, and contributions. Distinguish the developer and lead responsibilities at Defenzelite. |
| Featured projects | Six case studies with project context, Ankita’s contribution, and supported technologies or outcomes. Details are available from accessible controls. Use original abstract artwork or diagrams and approved project media. |
| Backend architecture | A labeled, illustrative request lifecycle with user-initiated playback and step navigation. Show client, Laravel API and validation, business logic, database, and response, with an illustrative payment branch. Provide an equivalent step-by-step text view. Use fictional payloads and local state only. |
| Education | Both degrees with institution names and dates from the résumés. |
| Contact and socials | Clear contact copy and approved links only. Withhold direct contact details, social links, and résumé downloads pending approval. This phase plans no form submission. |
| Footer | Circular portrait icon, role, useful navigation, approved links when available, and an accessible back-to-top action. |

## Professional content baseline

Both résumés agree on employment dates and education. The prototype gives conflicting dates and a different degree history. Use the entries below for site copy. Both résumé profiles say **4 years**, and the brief specifies **4+ years of experience** for the site. Use the brief’s wording and review the experience figure and current-role language before release. Keep **50,000+ production users** and **seven sports** associated with Bettor Fantasy.

### Experience

| Employer | Title and dates | Contributions to feature |
| --- | --- | --- |
| Elegant MicroWeb | Backend Developer (Laravel), April 2024–Present | RESTful APIs, schema and query optimization, payment gateway integration, production issue resolution, and Angular admin maintenance. Collaborated with frontend, QA, and product in Agile sprints. |
| Defenzelite | Project Lead Developer, October 2021–March 2024 | Worked as a PHP/Laravel developer for roughly two years and moved into a lead role for the final six months. Led projects, mentored developers, and contributed to internal tooling and client systems. |

### Featured case studies

| Project | Résumé-backed contribution |
| --- | --- |
| Bettor Fantasy | Built and maintained PHP/Laravel REST APIs for player selection, betting, and cash or coin settlement on a live platform spanning NFL, NHL, MLB, NASCAR, NCAAF, NCAAB, and golf. Owned the NASCAR integration, including its data model, APIs, and betting logic. Led payment gateway integration from architecture through implementation, optimized MySQL schemas, and implemented promotions and reporting logic. |
| TaTracker | Built a PHP/Laravel bulk résumé-upload pipeline for a multi-tenant recruiting platform. Integrated a third-party parsing API to extract and store candidate data from ZIP archives of PDF résumés. |
| SoulGreen | Designed MySQL product and order tables and implemented e-commerce order-processing workflows in the PHP/Laravel admin panel. |
| Employee Management System | Designed and built an internal system covering attendance, leave requests, and payroll tracking. |
| Oncofix | Extended an oncology patient-management platform from one to ten cancer-type configurations and updated calculation logic, the admin panel, and UI. |
| RRCT | Corrected core calculations and built reporting and UI features for a tracking and reporting system. |

The first three projects belong to the Elegant MicroWeb role. The other three belong to Defenzelite. Use the Projects section of `ankita_resume.pdf` for explicit technology labels and the experience sections of both résumés for responsibilities. The résumés describe PHP/Laravel at Defenzelite at the role level, so keep stack labels off those individual cases unless confirmed. Use verified sources for external links, logos, client screenshots, and additional outcomes.

### Technical skills

- **Languages and frameworks** — PHP, Laravel, JavaScript, jQuery.
- **Databases** — MySQL, SQL, schema design, query optimization.
- **Backend and architecture** — RESTful APIs, MVC, third-party API integration, payment gateway integration.
- **Frontend integration** — HTML, CSS, Bootstrap, Angular integration and maintenance.
- **Practices** — Agile/Scrum, production support and debugging, cross-functional collaboration, and developer mentoring from the Defenzelite role.

### Education

| Credential | Institution | Dates |
| --- | --- | --- |
| Master of Computer Applications — Computer Science | Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal | July 2023–June 2025 |
| Bachelor of Computer Application | Makhanlal Chaturvedi National University of Journalism and Communication, Bhopal | July 2018–June 2021 |

## Technical and quality requirements

- **Stack.** React, JavaScript and JSX, Vite, Tailwind CSS, Lucide React, Three.js, React Three Fiber, Drei, GSAP with ScrollTrigger, Motion, Lenis, and React Three Postprocessing. Integrate them in the phase where their role is needed. Use one owner for each animated property as defined in the [animation plan](ANIMATION_PLAN.md).
- **Compatibility and licensing.** Before integration, verify Node, Vite, React and JSX tooling requirements, React and Fiber peer versions, Three.js and scene-package peers, and the Lenis/ScrollTrigger integration. Check official docs, package licenses, and attribution for the exact versions selected. Assess React Bits, Aceternity UI, Magic UI, Animate UI, Motion Primitives, and UIverse selectively for effects with a clear design purpose and verified component-specific terms. Record the version, source, license, and changes for each borrowed component.
- **Responsive layout.** Compose mobile views with readable single-column storytelling and touch controls, then expand content on tablets, laptops, and large displays. Verify reflow at 320 CSS px, portrait and landscape phone layouts, 200% zoom, and desktop sizes from the [design system](DESIGN_SYSTEM.md). Use wrapping or stacked control groups and keep the viewport free of horizontal overflow.
- **Accessibility.** Target WCAG 2.2 AA. Provide semantic landmarks, heading hierarchy, a skip link, focus indicators, proper accessible names, logical focus order, color contrast, and equivalent access to all controls. Use text and icons alongside color for state. Honor `prefers-reduced-motion` and provide controls for persistent motion. Verify with keyboard, screen reader checks, and automated contrast and accessibility scans. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **Performance.** Target smooth 60 FPS in normal hero and architecture interactions on a capable test device. Record the device, browser, viewport, quality tier, and warm-cache frame trace. Prioritize the hero image, reserve media dimensions, optimize derivatives to WebP or AVIF where appropriate, and defer lower-section assets and 3D chunks. Bound device pixel ratio, geometry, particles, and postprocessing. Pause work offscreen and when the tab is hidden. Tune the default quality against the traces.
- **Resilience.** Provide a complete static hero and readable skills and architecture views with unavailable or lost WebGL, failed scene imports, reduced motion, or low-capability profiles. Keep focus and interactive state stable during fallback. Treat canvas as an enhancement and verify cleanup of listeners, observers, timelines, and scene resources.
- **Privacy and delivery.** Keep reference originals outside `public/`, deployable imports, output, and Git. Verify the final build contains only intended derivatives and approved copy. The published contact surface has no live API, collection form, trackers, or client credentials in initial scope.

## Phase 00 review items

- Review `ankita-02.png` as the hero crop in the first visual asset phase. The named WebPs are absent, and the supplied PNGs are usable originals for the eventual derivatives.
- Approve specific public contact channels and any public résumé version before those links are implemented. Review any external project media or URLs if supplied later.
- Confirm the provisional typography and responsive compositions from the [design system](DESIGN_SYSTEM.md) during visual review. Resolve exact dependency versions and licenses before each integration.
