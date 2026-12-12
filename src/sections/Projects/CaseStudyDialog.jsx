import { useRef } from 'react'
import { createPortal } from 'react-dom'
import { motion, useIsPresent } from 'motion/react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { animation } from '@/config/animation.config'
import { useFocusTrap } from '@/hooks/useFocusTrap'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { ProjectIllustration } from './ProjectIllustration'

function List({ title, items }) {
  return (
    <section className="case-block">
      <h3 className="technical text-accent">{title}</h3>
      <ul className="case-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  )
}

// Expands from the card that opened it (a FLIP-style shared-element transition), traps focus,
// closes on Escape or backdrop click, and returns focus to the trigger.
export function CaseStudyDialog({ project, origin, onClose, onNavigate, position }) {
  const panel = useRef(null)
  const closeButton = useRef(null)
  const present = useIsPresent()
  const { reducedMotion } = useMotionPreferences()
  useFocusTrap(panel, present, { onEscape: onClose, initialFocus: closeButton })

  const from = (() => {
    if (reducedMotion || !origin) return { opacity: 0 }
    const x = origin.left + origin.width / 2 - window.innerWidth / 2
    const y = origin.top + origin.height / 2 - window.innerHeight / 2
    return {
      opacity: 0,
      x,
      y,
      scale: Math.min(0.9, origin.width / Math.min(window.innerWidth, 960)),
    }
  })()

  return createPortal(
    <motion.div
      className="case-backdrop"
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0 : animation.duration.base }}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      <motion.div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        aria-describedby="case-summary"
        className="case-dialog"
        data-lenis-prevent
        initial={from}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        exit={from}
        transition={{ duration: reducedMotion ? 0 : 0.5, ease: animation.ease }}
      >
        <div className="case-toolbar">
          <p className="technical text-muted">
            Case study {project.index} / 0{position.total}
          </p>
          <button
            ref={closeButton}
            type="button"
            className="nav-icon-button"
            onClick={onClose}
            aria-label="Close case study"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <motion.div
          key={project.id}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <header className="case-header">
            <p className="technical text-accent">
              {project.category} · {project.employer}
            </p>
            <h2
              id="case-title"
              className="mt-3 font-display text-h2 font-semibold tracking-[-0.035em]"
            >
              {project.name}
            </h2>
            <p id="case-summary" className="body-lg mt-3 text-secondary">
              {project.summary}
            </p>
          </header>

          <figure className="case-figure">
            <ProjectIllustration id={project.id} className="project-art" />
            <figcaption className="conceptual-label">
              Conceptual illustration · not a production screenshot
            </figcaption>
          </figure>

          {project.stats && (
            <dl className="case-stats">
              {project.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="technical text-muted">{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="case-grid">
            <section className="case-block">
              <h3 className="technical text-accent">Overview</h3>
              <p className="mt-3 text-secondary">{project.overview}</p>
            </section>
            <section className="case-block">
              <h3 className="technical text-accent">Business context</h3>
              <p className="mt-3 text-secondary">{project.context}</p>
            </section>
            <List title="My responsibilities" items={project.responsibilities} />
            <List title="Technical contributions" items={project.contributions} />
            <List title="Engineering challenges" items={project.challenges} />
            <List title="Outcomes" items={project.outcomes} />
          </div>
        </motion.div>

        <footer className="case-footer">
          <div>
            <h3 className="technical text-muted">Technologies</h3>
            {project.technologies.length ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li key={tech} className="chip" data-tone="accent">
                    {tech}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="body-sm mt-3 text-muted">
                Delivered during my PHP/Laravel role at {project.employer}; per-project stack not
                itemized.
              </p>
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="experience-toggle"
              onClick={() => onNavigate(-1)}
              aria-label="Previous case study"
            >
              <ArrowLeft size={16} aria-hidden="true" />
              Prev
            </button>
            <button
              type="button"
              className="experience-toggle"
              onClick={() => onNavigate(1)}
              aria-label="Next case study"
            >
              Next
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </footer>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
