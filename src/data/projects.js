// Six case studies. Every contribution, challenge and outcome restates résumé content.
// Technology labels follow the Projects section of ankita_resume.pdf; the Defenzelite projects
// carry no per-project stack labels because the résumés only state PHP/Laravel at the role level.
// Illustrations are original conceptual artwork, not production screenshots.

export const projects = [
  {
    id: 'bettor-fantasy',
    index: '01',
    name: 'Bettor Fantasy',
    category: 'Multi-sport fantasy platform',
    employer: 'Elegant MicroWeb',
    featured: true,
    summary:
      'Laravel REST APIs for a live fantasy betting platform — real-time player selection, betting and cash/coin settlement across seven sports.',
    technologies: ['PHP', 'Laravel', 'MySQL', 'REST APIs'],
    stats: [
      { value: '50,000+', label: 'Production users' },
      { value: '7', label: 'Sports' },
      { value: 'NASCAR', label: 'Delivered independently' },
    ],
    overview:
      'Bettor Fantasy is a live multi-sport fantasy betting platform spanning NFL, NHL, MLB, NASCAR, NCAAF, NCAAB and golf, serving more than 50,000 production users.',
    context:
      'The platform handles real-time player selection, betting, and settlement in both cash and coins, with promotions and reporting running on the same production data.',
    responsibilities: [
      'Build and maintain the platform’s RESTful APIs in Laravel.',
      'Own the payment gateway integration independently, from architecture through implementation.',
      'Partner with Angular frontend, QA and product teams in Agile sprints, and maintain the Angular admin panel.',
    ],
    contributions: [
      'Production APIs for multi-sport player selection, betting and cash/coin settlement.',
      'End-to-end NASCAR integration as a new sport vertical — data model, APIs and all related betting logic.',
      'Database schemas for betting, promotions and reporting, architected and optimized at production scale.',
      'Core business logic for promotions, reporting and payment-processing workflows.',
    ],
    challenges: [
      'Adding a new sport vertical to a platform already live for 50,000+ users.',
      'Owning a payment gateway integration alone, from architecture through implementation.',
      'Keeping schemas efficient for betting, promotions and reporting workloads at production scale.',
    ],
    outcomes: [
      'NASCAR shipped as a sport vertical alongside six existing sports.',
      'Payment gateway integration owned from architecture to implementation.',
      'Production issues resolved and new features shipped with cross-functional sprint teams.',
    ],
  },
  {
    id: 'tatracker',
    index: '02',
    name: 'TaTracker',
    category: 'Multi-tenant recruitment platform',
    employer: 'Elegant MicroWeb',
    summary:
      'A bulk résumé-upload pipeline that unpacks ZIP archives of PDFs and extracts candidate data through a third-party parsing API.',
    technologies: ['PHP', 'Laravel', 'Third-party API'],
    overview: 'TaTracker is a multi-tenant recruiting platform.',
    context:
      'Recruiters needed to bring many candidate résumés in at once rather than entering candidates individually.',
    responsibilities: [
      'Build the bulk résumé-upload pipeline.',
      'Integrate the third-party parsing API.',
    ],
    contributions: [
      'ZIP archive processing for batches of PDF résumés.',
      'Résumé parsing through a third-party API.',
      'Extraction and storage of candidate information.',
    ],
    challenges: [
      'Turning archives of unstructured PDF résumés into stored, structured candidate records.',
    ],
    outcomes: ['Candidate data extracted and stored from bulk ZIP uploads.'],
  },
  {
    id: 'soulgreen',
    index: '03',
    name: 'SoulGreen',
    category: 'E-commerce platform',
    employer: 'Elegant MicroWeb',
    summary:
      'Product and order database design, plus order-processing workflows in the admin panel.',
    technologies: ['PHP', 'Laravel', 'MySQL'],
    overview: 'SoulGreen is an e-commerce platform.',
    context:
      'The admin team manages products and processes orders through an administration panel.',
    responsibilities: [
      'Design the product and order tables.',
      'Implement order processing in the admin panel.',
    ],
    contributions: [
      'Product database design.',
      'Order database design.',
      'Administration workflows and order-processing functionality.',
    ],
    challenges: ['Modeling products and orders so the admin panel can process orders reliably.'],
    outcomes: ['Order-processing workflows implemented in the admin panel.'],
  },
  {
    id: 'employee-management',
    index: '04',
    name: 'Employee Management System',
    category: 'Internal enterprise application',
    employer: 'Defenzelite',
    summary: 'An internal system covering attendance, leave requests and payroll tracking.',
    technologies: [],
    overview: 'An internal employee management system built at Defenzelite.',
    context: 'Attendance, leave and payroll tracking were brought together in one internal tool.',
    responsibilities: ['Design and build the system.'],
    contributions: [
      'Employee attendance.',
      'Leave requests.',
      'Payroll tracking.',
      'Internal management workflows.',
    ],
    challenges: ['Covering three related HR workflows in one internal application.'],
    outcomes: ['Internal system delivered for attendance, leave and payroll tracking.'],
  },
  {
    id: 'oncofix',
    index: '05',
    name: 'Oncofix',
    category: 'Oncology patient-management platform',
    employer: 'Defenzelite',
    summary:
      'Scaled supported cancer-type configurations from one to ten, with calculation, admin and UI updates.',
    technologies: [],
    stats: [{ value: '1 → 10', label: 'Cancer-type configurations' }],
    overview: 'Oncofix is an oncology patient-management platform.',
    context: 'The platform originally supported a single cancer-type configuration.',
    responsibilities: ['Extend the platform to additional cancer-type configurations.'],
    contributions: [
      'Expansion from one to ten supported cancer-type configurations.',
      'Replicated calculation logic and files for each configuration.',
      'Administration panel updates.',
      'UI improvements.',
    ],
    challenges: ['Extending configuration-specific calculation logic tenfold.'],
    outcomes: ['Ten supported cancer-type configurations, up from one.'],
  },
  {
    id: 'rrct',
    index: '06',
    name: 'RRCT',
    category: 'Tracking & reporting system',
    employer: 'Defenzelite',
    summary: 'Corrected core calculation logic and built reporting and UI features.',
    technologies: [],
    overview: 'RRCT is a tracking and reporting system.',
    context: 'Its core calculations needed correction before reports could be relied on.',
    responsibilities: ['Correct the core calculation logic.', 'Build reporting and UI features.'],
    contributions: [
      'Core calculation logic corrections.',
      'Reporting functionality.',
      'User interface improvements.',
    ],
    challenges: ['Fixing calculation logic at the core of the reporting system.'],
    outcomes: ['Corrected calculations and new reporting features.'],
  },
]

export const projectById = Object.fromEntries(projects.map((project) => [project.id, project]))
