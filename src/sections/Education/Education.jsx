import { useRef } from 'react'
import { CalendarRange, GraduationCap, MapPin } from 'lucide-react'
import { gsap, useGSAP } from '@/components/animations/gsap'
import { SectionHeader } from '@/components/common/SectionHeader'
import { InteractiveCard } from '@/components/ui/Cards'
import { education } from '@/data/education'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import './education.css'

export function Education() {
  const root = useRef(null)
  const { reducedMotion } = useMotionPreferences()

  useGSAP(
    () => {
      if (reducedMotion) return
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: '.education-track', start: 'top 80%', once: true },
      })
      timeline
        .from('.education-path-fill', { scaleX: 0, scaleY: 0, duration: 1.2, ease: 'power2.inOut' })
        .from(
          '.education-marker',
          { scale: 0, opacity: 0, duration: 0.5, stagger: 0.25, ease: 'back.out(2)' },
          0.1,
        )
        .from(
          '.education-card-wrap',
          {
            opacity: 0,
            y: 32,
            duration: 0.9,
            stagger: 0.18,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.2,
        )
    },
    { scope: root, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  return (
    <section
      id="education"
      ref={root}
      className="relative isolate py-section"
      aria-labelledby="education-title"
    >
      <div className="container-shell max-w-page">
        <SectionHeader
          index="07"
          eyebrow="Education"
          title="Academic foundation."
          id="education-title"
        />
        <div className="education-track">
          <span className="education-path" aria-hidden="true">
            <span className="education-path-fill" />
          </span>
          <ol className="education-list">
            {education.map((item) => (
              <li key={item.id} className="education-item">
                <span className="education-marker" aria-hidden="true">
                  <GraduationCap size={18} strokeWidth={1.7} />
                </span>
                <div className="education-card-wrap">
                  <InteractiveCard as="article" strength={3} aria-labelledby={`${item.id}-degree`}>
                    <p className="technical text-accent">{item.abbreviation}</p>
                    <h3
                      id={`${item.id}-degree`}
                      className="mt-2 font-display text-h4 font-semibold tracking-[-0.025em]"
                    >
                      {item.degree}
                    </h3>
                    {item.field && <p className="mt-1 text-secondary">{item.field}</p>}
                    <p className="mt-4 font-medium text-primary">{item.institution}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="chip">
                        <CalendarRange size={13} aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="chip">
                        <MapPin size={13} aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>
                  </InteractiveCard>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
