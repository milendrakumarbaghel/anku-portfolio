import { useId } from 'react'
import { cn } from '@/utils/cn'
import { monogramPaths } from './monogramPaths'

export function Monogram({ className, title, strokeWidth = 4.2, ...props }) {
  const id = useId()
  const gradient = `ar-gradient-${id}`
  return (
    <svg
      viewBox="0 0 71 44"
      className={cn('h-auto w-12', className)}
      fill="none"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
      {...props}
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="71" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#b8fbff" />
          <stop offset="0.45" stopColor="#00d9ff" />
          <stop offset="1" stopColor="#0891b2" />
        </linearGradient>
      </defs>
      <g
        stroke={`url(#${gradient})`}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {Object.values(monogramPaths).map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  )
}
