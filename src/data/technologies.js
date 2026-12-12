import { siAngular, siHtml5, siJavascript, siJquery, siLaravel, siMysql, siPhp } from 'simple-icons'

// Brand marks come from Simple Icons (CC0-1.0). They are rendered in the site's monochrome
// palette instead of brand colors. Generic concepts use 24×24 stroke paths drawn for this project.
const brand = (icon) => ({ kind: 'brand', path: icon.path, title: icon.title })

const stroke = (paths) => ({ kind: 'stroke', paths })

export const techIcons = {
  php: brand(siPhp),
  laravel: brand(siLaravel),
  mysql: brand(siMysql),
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
