// Skills listed in both résumés' Technical Skills sections and supported by the experience entries.
// No proficiency percentages. `orbit` places a skill as a node in the 3D universe (0 = innermost).

export const skillCategories = [
  { id: 'all', label: 'All' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'integrations', label: 'Integrations' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'practices', label: 'Engineering Practices' },
]

export const skills = [
  {
    id: 'php',
    name: 'PHP',
    icon: 'php',
    category: 'backend',
    orbit: 0,
    application:
      'Primary language across four years of backend work, from client and internal systems at Defenzelite to the Bettor Fantasy platform.',
    projects: ['bettor-fantasy', 'tatracker', 'soulgreen'],
    capabilities: [
      'Server-side application logic',
      'MVC application structure',
      'Production debugging',
    ],
  },
  {
    id: 'laravel',
    name: 'Laravel',
    icon: 'laravel',
    category: 'backend',
    orbit: 0,
    application:
      'Framework for the RESTful APIs behind player selection, betting and cash/coin settlement on a live multi-sport platform.',
    projects: ['bettor-fantasy', 'tatracker', 'soulgreen'],
    capabilities: [
      'RESTful API development',
      'Admin panel workflows',
      'Payment-processing business logic',
    ],
  },
  {
    id: 'rest',
    name: 'REST APIs',
    icon: 'rest',
    category: 'backend',
    orbit: 1,
    application:
      'Designing and maintaining the APIs that power Bettor Fantasy, including the full API surface for the NASCAR sport vertical.',
    projects: ['bettor-fantasy'],
    capabilities: [
      'Endpoint design',
      'Integration with Angular frontends',
      'Production issue resolution',
    ],
  },
  {
    id: 'mvc',
    name: 'MVC',
    icon: 'layers',
    category: 'backend',
    related: ['laravel', 'php'],
    application:
      'Structuring Laravel applications into models, controllers and views across client and internal projects.',
    projects: ['bettor-fantasy'],
    capabilities: ['Separation of concerns', 'Maintainable feature modules'],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    icon: 'mysql',
    category: 'database',
    orbit: 1,
    application:
      'Architecting and optimizing schemas that support betting, promotions and reporting, and designing e-commerce product and order tables.',
    projects: ['bettor-fantasy', 'soulgreen'],
    capabilities: ['Schema design', 'Query optimization', 'Data modeling for new features'],
  },
  {
    id: 'sql',
    name: 'SQL',
    icon: 'sql',
    category: 'database',
    orbit: 2,
    application:
      'Writing and tuning the queries behind reporting workflows and production data access.',
    projects: ['bettor-fantasy'],
    capabilities: ['Query optimization', 'Reporting queries', 'Production data investigation'],
  },
  {
    id: 'third-party',
    name: 'Third-party APIs',
    icon: 'plug',
    category: 'integrations',
    related: ['rest', 'laravel'],
    application:
      'Integrating a third-party parsing API to extract candidate data from ZIP archives of PDF résumés for TaTracker.',
    projects: ['tatracker'],
    capabilities: [
      'External API integration',
      'Bulk upload pipelines',
      'Data extraction and storage',
    ],
  },
  {
    id: 'payments',
    name: 'Payment Gateways',
    icon: 'card',
    category: 'integrations',
    related: ['laravel', 'mysql', 'rest'],
    application:
      'Owning the Bettor Fantasy payment gateway integration independently, from architecture through implementation.',
    projects: ['bettor-fantasy'],
    capabilities: [
      'Integration architecture',
      'Payment-processing workflows',
      'Cash and coin settlement',
    ],
  },
  {
    id: 'business-logic',
    name: 'Business Logic',
    icon: 'workflow',
    category: 'integrations',
    related: ['laravel', 'php'],
    application:
      'Implementing core rules for promotions, reporting, betting and payment processing, and correcting calculation logic in RRCT and Oncofix.',
    projects: ['bettor-fantasy', 'oncofix', 'rrct'],
    capabilities: ['Promotions and reporting rules', 'Calculation logic', 'Settlement workflows'],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: 'javascript',
    category: 'frontend',
    orbit: 2,
    application:
      'Listed with PHP and Laravel among core languages; supports frontend integration alongside jQuery and Angular.',
    projects: [],
    capabilities: ['Frontend integration', 'Interactive admin features'],
  },
  {
    id: 'jquery',
    name: 'jQuery',
    icon: 'jquery',
    category: 'frontend',
    related: ['javascript'],
    application: 'Listed among core languages and libraries alongside JavaScript.',
    projects: [],
    capabilities: ['Frontend integration'],
  },
  {
    id: 'angular',
    name: 'Angular',
    icon: 'angular',
    category: 'frontend',
    orbit: 2,
    application:
      'Partnering with the Angular frontend team and maintaining the Angular-based admin panel as business requirements evolve.',
    projects: ['bettor-fantasy'],
    capabilities: ['Admin panel maintenance', 'API integration with frontend teams'],
  },
  {
    id: 'html-css',
    name: 'HTML, CSS & Bootstrap',
    icon: 'html5',
    category: 'frontend',
    related: ['javascript'],
    application: 'Building admin panel screens and UI updates for internal and client systems.',
    projects: ['oncofix', 'rrct'],
    capabilities: ['Admin interfaces', 'UI improvements'],
  },
  {
    id: 'agile',
    name: 'Agile / Scrum',
    icon: 'repeat',
    category: 'practices',
    related: ['angular', 'rest'],
    application:
      'Shipping features with Angular frontend, QA and product teams within Agile sprints.',
    projects: ['bettor-fantasy'],
    capabilities: ['Sprint delivery', 'Cross-functional planning'],
  },
  {
    id: 'production-support',
    name: 'Production Support & Debugging',
    icon: 'bug',
    category: 'practices',
    related: ['laravel', 'mysql'],
    application: 'Resolving production issues on a live platform serving 50,000+ users.',
    projects: ['bettor-fantasy'],
    capabilities: ['Incident investigation', 'Root-cause fixes'],
  },
  {
    id: 'collaboration',
    name: 'Cross-functional Collaboration',
    icon: 'users',
    category: 'practices',
    related: ['angular', 'rest'],
    application:
      'Working with frontend, QA and product teams to resolve issues and ship new features.',
    projects: ['bettor-fantasy'],
    capabilities: ['Frontend–backend contracts', 'QA partnership'],
  },
  {
    id: 'ownership',
    name: 'Feature Ownership',
    icon: 'flag',
    category: 'practices',
    related: ['laravel', 'mysql', 'rest'],
    application:
      'Owning the NASCAR integration end to end — data model, APIs and betting logic — and features from schema to deployment.',
    projects: ['bettor-fantasy'],
    capabilities: ['End-to-end delivery', 'Technical design'],
  },
  {
    id: 'mentoring',
    name: 'Developer Mentoring',
    icon: 'graduation',
    category: 'practices',
    related: ['php', 'laravel'],
    application:
      'Leading projects and mentoring developers during the final six months at Defenzelite.',
    projects: [],
    capabilities: ['Project leadership', 'Code guidance', 'Internal tooling'],
  },
]

export const categoryLabel = Object.fromEntries(skillCategories.map(({ id, label }) => [id, label]))
