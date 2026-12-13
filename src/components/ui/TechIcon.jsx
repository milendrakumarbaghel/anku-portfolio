import {
  Bug,
  CreditCard,
  Database,
  Flag,
  GraduationCap,
  Layers,
  Plug,
  Repeat,
  Server,
  Users,
  Workflow,
} from 'lucide-react'
import { techIcons } from '@/data/technologies'
import './technology.css'

const generic = {
  server: Server,
  database: Database,
  plug: Plug,
  flag: Flag,
  layers: Layers,
  card: CreditCard,
  workflow: Workflow,
  repeat: Repeat,
  bug: Bug,
  users: Users,
  graduation: GraduationCap,
}

// One vector source for scene tiles, chips and detail headings.
export function TechIcon({
  name,
  size = 24,
  className,
  strokeWidth = name === 'mysql' ? 1.4 : 1.75,
  ...props
}) {
  const icon = techIcons[name]
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    'data-icon': name,
    className,
    'aria-hidden': true,
    focusable: false,
    ...props,
  }

  if (icon?.kind === 'brand') {
    return (
      <svg {...shared} fill="currentColor" strokeLinejoin="round">
        <path d={icon.path} />
      </svg>
    )
  }
  if (icon?.kind === 'stroke') {
    return (
      <svg
        {...shared}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icon.paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    )
  }
  const Icon = generic[name] ?? Layers
  return (
    <Icon
      size={size}
      className={className}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      {...props}
    />
  )
}

export function LinkedInIcon({ size = 20, className }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fillRule="evenodd"
        d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm1.25 7.7h2.8V19h-2.8ZM6.65 5a1.65 1.65 0 1 0 0 3.3 1.65 1.65 0 0 0 0-3.3ZM10 9.7h2.7V11a3.15 3.15 0 0 1 2.9-1.55c2.65 0 3.4 1.65 3.4 4.25V19h-2.85v-4.85c0-1.1-.15-2.25-1.55-2.25-1.45 0-1.75 1.1-1.75 2.2V19H10Z"
      />
    </svg>
  )
}
