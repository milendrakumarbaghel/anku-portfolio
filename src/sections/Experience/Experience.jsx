import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Briefcase, ChevronDown, MapPin } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '@/components/animations/gsap'
import { SectionHeader } from '@/components/common/SectionHeader'
import { InteractiveCard } from '@/components/ui/Cards'
import { animation } from '@/config/animation.config'
import { experience } from '@/data/experience'
import { projectById } from '@/data/projects'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import './experience.css'

function RoleProgression({ roles }) {
  if (roles.length === 1) {
    return <p className="experience-role">{roles[0].title}</p>
  }
  return (
    <ol className="role-progression" aria-label="Role progression">
      {roles.map((role, index) => (
        <li key={role.title}>
          {index > 0 && <ArrowRight size={14} aria-hidden="true" className="text-accent" />}
          <span className="role-step">
            <span className="experience-role">{role.title}</span>
            <span className="technical text-muted">{role.period}</span>
          </span>
        </li>
      ))}
    </ol>
  )
}

function Job({ job }) {
  const [open, setOpen] = useState(false)
  const { reducedMotion } = useMotionPreferences()
  const panelId = useId()
  return (
    <InteractiveCard
      as="article"
      className="experience-card"
      strength={2.5}
      aria-labelledby={`${job.id}-title`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="experience-icon">
            <Briefcase size={20} strokeWidth={1.6} aria-hidden="true" />
          </span>
          <div>
            <h3
              id={`${job.id}-title`}
              className="font-display text-h4 font-semibold tracking-[-0.025em]"
            >
              {job.company}
            </h3>
            <p className="caption flex items-center gap-1.5 text-muted">
              <MapPin size={13} aria-hidden="true" />
              {job.location}
            </p>
          </div>
        </div>
        <p className="chip" data-tone="accent">
          <time dateTime={job.period.startISO}>{job.period.start}</time> – {job.period.end}
        </p>
      </div>

      <div className="mt-5">
        <RoleProgression roles={job.roles} />
      </div>
      <p className="mt-4 text-secondary">{job.summary}</p>

      <ul className="experience-list mt-5">
        {job.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="more"
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: animation.duration.reveal, ease: animation.ease }}
            className="overflow-hidden"
          >
            <ul className="experience-list pt-3">
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <ul className="flex flex-wrap gap-2" aria-label="Projects">
          {job.projects.map((id) => (
            <li key={id} className="chip">
              {projectById[id].name}
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="experience-toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Show less' : 'All responsibilities'}
          <ChevronDown
            size={16}
            aria-hidden="true"
            className="transition-transform"
            style={{ rotate: open ? '180deg' : '0deg' }}
          />
        </button>
      </div>
    </InteractiveCard>
  )
}

export function Experience() {
  const root = useRef(null)
  const { reducedMotion } = useMotionPreferences()

  // GSAP draws the spine with scroll, lights nodes as they pass the reading line and
  // brings each card in with a short perspective move on its outer wrapper.
  useGSAP(
    () => {
      if (reducedMotion) return
      gsap.fromTo(
        '.timeline-spine-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.timeline', start: 'top 60%', end: 'bottom 60%', scrub: true },
        },
      )
      gsap.utils.toArray('.timeline-item').forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 60%',
          onEnter: () => item.setAttribute('data-active', 'true'),
          onLeaveBack: () => item.setAttribute('data-active', 'false'),
        })
        const side = item.dataset.side === 'right' ? 1 : -1
        gsap.from(item.querySelector('.timeline-card'), {
          opacity: 0,
          x: 40 * side,
          rotateY: -8 * side,
          duration: 1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: item, start: 'top 82%', once: true },
        })
        gsap.from(item.querySelector('.timeline-date'), {
          opacity: 0,
          y: 12,
          duration: 0.7,
          scrollTrigger: { trigger: item, start: 'top 82%', once: true },
        })
      })
    },
    { scope: root, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  return (
    <section
      id="experience"
      ref={root}
      className="section-surface section-rule relative isolate py-section"
      aria-labelledby="experience-title"
    >
      <div className="container-shell max-w-page">
        <SectionHeader
          index="04"
          eyebrow="Experience"
          title="Where the work happened."
          id="experience-title"
          lead="Two companies, one direction: owning backend features from the data model to production."
        />
        <div className="timeline" data-static={reducedMotion}>
          <span className="timeline-spine" aria-hidden="true">
            <span className="timeline-spine-fill" />
          </span>
          <ol className="timeline-items">
            {experience.map((job, index) => (
              <li
                key={job.id}
                className="timeline-item"
                data-side={index % 2 ? 'right' : 'left'}
                data-active={reducedMotion}
              >
                <span className="timeline-node" aria-hidden="true" />
                <span className="timeline-beam" aria-hidden="true" />
                <p className="timeline-date" aria-hidden="true">
                  <span className="font-display text-h3 font-semibold text-primary">
                    {job.period.start.split(' ')[1]}
                  </span>
                  <span className="technical text-muted">
                    {job.period.end === 'Present' ? 'to present' : `to ${job.period.end}`}
                  </span>
                </p>
                <div className="timeline-card">
                  <Job job={job} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
