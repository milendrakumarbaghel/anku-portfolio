import { RevealText, ScrollReveal } from '@/components/animations'
import { cn } from '@/utils/cn'

// Consistent section opening: numbered technical eyebrow, masked h2 reveal, optional lead.
export function SectionHeader({
  index,
  eyebrow,
  title,
  lead,
  id,
  align = 'start',
  className,
  children,
}) {
  return (
    <header
      className={cn('section-header', align === 'center' && 'mx-auto text-center', className)}
    >
      <ScrollReveal>
        <p
          className={cn(
            'technical flex items-center gap-3 text-accent',
            align === 'center' && 'justify-center',
          )}
        >
          {index && <span className="text-muted">{index}</span>}
          <span aria-hidden="true" className="h-px w-8 bg-accent/70" />
          {eyebrow}
        </p>
      </ScrollReveal>
      <h2
        id={id}
        className="mt-4 font-display text-h2 font-semibold tracking-[-0.035em] text-primary"
      >
        <RevealText>{title}</RevealText>
      </h2>
      {lead && (
        <ScrollReveal delay={0.1}>
          <p className="body-lg mt-4 max-w-[40rem] text-secondary">{lead}</p>
        </ScrollReveal>
      )}
      {children}
    </header>
  )
}
