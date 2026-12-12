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

// Renders a technology mark in the current text color. Decorative by default.
export function TechIcon({ name, size = 24, className, strokeWidth = 1.75, ...props }) {
  const icon = techIcons[name]
  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    className,
    'aria-hidden': true,
    focusable: false,
    ...props,
  }

  if (icon?.kind === 'brand') {
    return (
      <svg {...shared} fill="currentColor">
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
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 11v6M12 17v-3.5a2.5 2.5 0 0 1 5 0V17M12 11v6" />
      <circle cx="8" cy="7.75" r="0.6" fill="currentColor" />
    </svg>
  )
}
