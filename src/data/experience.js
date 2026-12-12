// Reverse-chronological. Dates and titles match both résumés.
export const experience = [
  {
    id: 'elegant-microweb',
    company: 'Elegant MicroWeb',
    location: 'India',
    period: { start: 'April 2024', end: 'Present', startISO: '2024-04' },
    roles: [{ title: 'Backend Developer — Laravel', period: 'April 2024 – Present' }],
    summary:
      'Core API development, database architecture and payment integration for Bettor Fantasy, a live multi-sport fantasy platform serving 50,000+ production users.',
    highlights: [
      'Develop and maintain Laravel RESTful APIs for Bettor Fantasy, covering seven sports.',
      'Independently delivered the NASCAR integration — data model, APIs and betting logic.',
      'Own payment gateway integration from architecture through implementation.',
    ],
    responsibilities: [
      'Design and optimize MySQL schemas for betting, promotions and reporting.',
      'Implement promotions, reporting and payment-processing workflows.',
      'Collaborate with Angular frontend, QA and product teams in Agile sprints.',
      'Resolve production issues on the live platform.',
      'Maintain the Angular-based admin panel as business requirements evolve.',
      'Additional contributions to TaTracker (bulk résumé pipeline) and SoulGreen (e-commerce).',
    ],
    projects: ['bettor-fantasy', 'tatracker', 'soulgreen'],
    stack: ['PHP', 'Laravel', 'MySQL', 'REST APIs', 'Angular'],
  },
  {
    id: 'defenzelite',
    company: 'Defenzelite',
    location: 'Seoni, Madhya Pradesh',
    period: { start: 'October 2021', end: 'March 2024', startISO: '2021-10' },
    roles: [
      { title: 'PHP/Laravel Developer', period: 'About two years' },
      { title: 'Project Lead Developer', period: 'Final six months' },
    ],
    summary:
      'Hands-on PHP/Laravel development across client and internal projects, followed by a lead role mentoring developers and driving internal tooling.',
    highlights: [
      'Built an internal employee management system for attendance, leave and payroll tracking.',
      'Extended Oncofix from one to ten supported cancer-type configurations.',
      'Led projects and mentored developers during the final six months.',
    ],
    responsibilities: [
      'Developed client and internal web applications in PHP and Laravel.',
      'Corrected core calculation logic in RRCT and built its reporting and UI features.',
      'Replicated Oncofix calculation logic and files per configuration, with admin panel and UI updates.',
      'Drove internal tooling as project lead.',
    ],
    projects: ['employee-management', 'oncofix', 'rrct'],
    stack: ['PHP', 'Laravel'],
  },
]
