// The CSS custom properties are the source of truth for values.
export const palette = [
  ['background', 'Obsidian'],
  ['surface', 'Graphite'],
  ['accent', 'Electric cyan'],
  ['accent-secondary', 'Ocean'],
  ['primary', 'Frost'],
  ['muted', 'Slate'],
]

export const typography = [
  {
    name: 'Space Grotesk',
    role: 'Display & headings',
    styles: ['display-xl', 'display-lg', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
  },
  {
    name: 'Inter',
    role: 'Body & interface',
    styles: ['body-lg', 'body', 'body-sm', 'caption', 'button'],
  },
  { name: 'JetBrains Mono', role: 'Technical labels', styles: ['technical'] },
]
