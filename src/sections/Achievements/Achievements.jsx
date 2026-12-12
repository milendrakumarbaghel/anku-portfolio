import { Database, Flag, Plug, Server } from 'lucide-react'
import { AnimatedCounter, StaggerContainer, StaggerItem } from '@/components/animations'
import { SectionHeader } from '@/components/common/SectionHeader'
import { InteractiveCard } from '@/components/ui/Cards'
import { metrics, strengths } from '@/data/achievements'
import './achievements.css'

const icons = { server: Server, database: Database, plug: Plug, flag: Flag }

function Metric({ metric }) {
  return (
    <InteractiveCard className="metric-card" tilt={false}>
      <p className="metric-value">
        <AnimatedCounter value={metric.value} prefix={metric.prefix} suffix={metric.suffix} />
      </p>
      <h3 className="metric-label">{metric.label}</h3>
      <p className="metric-context">{metric.context}</p>
    </InteractiveCard>
  )
}

function Strength({ strength, index }) {
  const Icon = icons[strength.icon]
  return (
    <InteractiveCard
      as="article"
      className="strength-card"
      aria-labelledby={`strength-${strength.id}`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className="strength-icon">
          <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
        </span>
        <span className="technical text-muted">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <h3
        id={`strength-${strength.id}`}
        className="mt-6 font-display text-h5 font-semibold tracking-[-0.02em]"
      >
        {strength.title}
      </h3>
      <p className="body-sm mt-3 text-secondary">{strength.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${strength.title} focus areas`}>
        {strength.points.map((point) => (
          <li key={point} className="chip">
            {point}
          </li>
        ))}
      </ul>
    </InteractiveCard>
  )
}

export function Achievements() {
  return (
    <section
      id="achievements"
      className="section-surface section-rule relative isolate py-section"
      aria-labelledby="achievements-title"
    >
      <div className="container-shell max-w-page">
        <SectionHeader
          index="02"
          eyebrow="Achievements"
          title="Proof in production."
          id="achievements-title"
          lead="Figures taken directly from my résumé, each with the context it belongs to."
        />
        <StaggerContainer className="metric-grid">
          {metrics.map((metric) => (
            <StaggerItem key={metric.id} className="h-full">
              <Metric metric={metric} />
            </StaggerItem>
          ))}
        </StaggerContainer>
        <StaggerContainer className="strength-grid">
          {strengths.map((strength, index) => (
            <StaggerItem key={strength.id} className="h-full">
              <Strength strength={strength} index={index} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
