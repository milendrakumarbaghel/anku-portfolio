import { cn } from '@/utils/cn'

export function Container({ as: Tag = 'div', width = 'page', className, ...props }) {
  return (
    <Tag
      className={cn(
        'container-shell',
        width === 'reading' ? 'max-w-reading' : 'max-w-page',
        className,
      )}
      {...props}
    />
  )
}

export function Section({ children, className, background, width, ...props }) {
  return (
    <section className={cn('relative isolate py-section', className)} {...props}>
      {background}
      <Container width={width}>{children}</Container>
    </section>
  )
}

export function ResponsiveGrid({ className, columns = 3, ...props }) {
  const layout = {
    2: 'sm:grid-cols-2',
    3: 'md:grid-cols-3',
    4: 'sm:grid-cols-2 lg:grid-cols-4',
    6: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6',
  }
  return (
    <div className={cn('grid min-w-0 gap-grid *:min-w-0', layout[columns], className)} {...props} />
  )
}

export function SectionBackground({ className, ...props }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 -z-10 overflow-clip', className)}
      {...props}
    />
  )
}
