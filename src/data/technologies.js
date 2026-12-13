import { siAngular, siHtml5, siJavascript, siJquery, siLaravel, siPhp } from 'simple-icons'

// Filled brand marks from Simple Icons (CC0-1.0) and small-size 24×24 line drawings.
const brand = (icon) => ({ kind: 'brand', path: icon.path, title: icon.title })

const stroke = (paths) => ({ kind: 'stroke', paths })

export const techIcons = {
  php: brand(siPhp),
  laravel: brand(siLaravel),
  // The full MySQL wordmark duplicates the label and is illegible at chip sizes.
  mysql: stroke([
    'M3.8 6.2C2.4 4.2 1.1 3.4 1.7 2.3c.6-1.1 3.1.1 4.2 1.1 4.3-.1 8.6 3.4 10.4 7.7l1.6 3.5c1.9.7 3.7 1.9 4.8 3.4-1.6.1-2.8.3-4.2.9 1 1.4 2.3 1.7 3.4 3',
    'M3.8 6.2c.7 1.9.9 3.2 2.2 4.8-1.1 2.9-.5 5.6 1.2 6.4.1-1.7.4-3 1.2-4 1.1 2.6 2.6 4 4 5',
    'M6.1 6.3l.3.4',
  ]),
  javascript: brand(siJavascript),
  angular: brand(siAngular),
  jquery: brand(siJquery),
  html5: brand(siHtml5),
  rest: stroke(['M7 8l-4 4 4 4', 'M17 8l4 4-4 4', 'M14 4l-4 16']),
  sql: stroke([
    'M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Z',
    'M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6',
    'M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  ]),
}

export const techLabels = {
  php: 'PHP',
  laravel: 'Laravel',
  mysql: 'MySQL',
  javascript: 'JavaScript',
  rest: 'REST APIs',
  angular: 'Angular',
  sql: 'SQL',
}
