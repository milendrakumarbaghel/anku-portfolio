import { useId, useState, cloneElement } from 'react'
import { LoaderCircle } from 'lucide-react'
import { cn } from '@/utils/cn'

const tones = {
  neutral: 'text-secondary bg-elevated border-line',
  accent: 'text-accent bg-accent/10 border-line-accent',
  success: 'text-success bg-success/10 border-success/25',
  warning: 'text-warning bg-warning/10 border-warning/25',
  error: 'text-error bg-error/10 border-error/25',
}

export function Badge({ className, variant = 'neutral', ...props }) {
  return (
    <span
      className={cn(
        'caption inline-flex items-center gap-2 rounded-full border px-3 py-1 font-medium',
        tones[variant],
        className,
      )}
      {...props}
    />
  )
}

export function TechBadge({ icon: Icon, children, className, ...props }) {
  return (
    <Badge className={cn('rounded-lg px-3 py-2 font-mono', className)} {...props}>
      {Icon && <Icon aria-hidden="true" size={16} className="text-accent" />}
      {children}
    </Badge>
  )
}

export function SectionHeading({
  eyebrow,
  icon: Icon,
  as: Heading = 'h2',
  className,
  children,
  ...props
}) {
  return (
    <Heading className={cn('flex flex-wrap items-center gap-3', className)} {...props}>
      {eyebrow && <span className="technical w-full text-accent">{eyebrow}</span>}
      {Icon && <Icon aria-hidden="true" size={25} className="text-accent" strokeWidth={1.75} />}
      {children}
    </Heading>
  )
}

export function GradientText({ className, ...props }) {
  return <span className={cn('gradient-text', className)} {...props} />
}

export function Divider({ className, ...props }) {
  return <hr className={cn('border-line', className)} {...props} />
}

export function Tooltip({ content, children, className, ...props }) {
  const id = useId()
  const [dismissed, setDismissed] = useState(false)
  return (
    <span
      className={cn('group/tooltip relative inline-flex', className)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setDismissed(true)
      }}
      onFocus={() => setDismissed(false)}
      onPointerEnter={() => setDismissed(false)}
      {...props}
    >
      {cloneElement(children, { 'aria-describedby': id })}
      <span
        id={id}
        role="tooltip"
        hidden={dismissed}
        className="caption invisible absolute bottom-full left-1/2 z-20 w-max max-w-40 -translate-x-1/2 pb-2 group-focus-within/tooltip:visible group-hover/tooltip:visible"
      >
        <span className="block rounded-lg border border-line bg-elevated px-3 py-1.5 text-primary shadow-lg">
          {content}
        </span>
      </span>
    </span>
  )
}

export function Skeleton({ className, ...props }) {
  return (
    <span
      aria-hidden="true"
      className={cn('block min-h-3 rounded-md bg-muted/20 motion-safe:animate-pulse', className)}
      {...props}
    />
  )
}

export function LoadingSpinner({ label = 'Loading', className, ...props }) {
  return (
    <span role="status" className={cn('inline-flex text-accent', className)} {...props}>
      <LoaderCircle className="motion-safe:animate-spin" aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  )
}
