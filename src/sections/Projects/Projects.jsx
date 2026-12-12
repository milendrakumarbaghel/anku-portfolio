import { useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '@/components/animations/gsap'
import { SectionHeader } from '@/components/common/SectionHeader'
import { InteractiveCard } from '@/components/ui/Cards'
import { projects } from '@/data/projects'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { cn } from '@/utils/cn'
import { CaseStudyDialog } from './CaseStudyDialog'
import { ProjectIllustration } from './ProjectIllustration'
import './projects.css'

function OpenButton({ project, onOpen }) {
  return (
    <button
      type="button"
      className="project-open"
      aria-haspopup="dialog"
      aria-label={`Read the ${project.name} case study`}
      onClick={(event) => onOpen(project.id, event.currentTarget.closest('.interactive-card'))}
    >
      Read case study
      <ArrowUpRight size={16} aria-hidden="true" />
    </button>
  )
}

function Technologies({ project }) {
  if (!project.technologies.length) return <p className="chip">{project.employer}</p>
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Technologies">
      {project.technologies.map((tech) => (
        <li key={tech} className="chip">
          {tech}
        </li>
      ))}
    </ul>
  )
}

function ProjectCard({ project, variant, onOpen }) {
  return (
    <div className="project-wrap" data-variant={variant}>
      <InteractiveCard
        as="article"
        className={cn('project-card')}
        strength={variant === 'featured' ? 2 : 3.5}
        aria-labelledby={`${project.id}-name`}
      >
        <div className="project-media">
          <ProjectIllustration id={project.id} className="project-art" />
          <span className="conceptual-label project-media-label">Conceptual illustration</span>
        </div>
        <div className="project-body">
          <p className="technical flex items-center gap-3 text-muted">
            <span className="text-accent">{project.index}</span>
            {project.category}
          </p>
          <h3 id={`${project.id}-name`} className="project-name">
            {project.name}
          </h3>
          <p className="project-summary">{project.summary}</p>
          {variant === 'featured' && project.stats && (
            <dl className="project-stats">
              {project.stats.map((stat) => (
                <div key={stat.label}>
                  <dd>{stat.value}</dd>
                  <dt className="technical text-muted">{stat.label}</dt>
                </div>
              ))}
            </dl>
          )}
          <div className="project-footer">
            <Technologies project={project} />
            <OpenButton project={project} onOpen={onOpen} />
          </div>
        </div>
      </InteractiveCard>
    </div>
  )
}

export function Projects() {
  const root = useRef(null)
  const [openId, setOpenId] = useState(null)
  const [origin, setOrigin] = useState(null)
  const { reducedMotion } = useMotionPreferences()
  const [featured, ...rest] = projects
  const current = projects.find((project) => project.id === openId)
  const microweb = rest.filter((project) => project.employer === 'Elegant MicroWeb')
  const defenzelite = rest.filter((project) => project.employer === 'Defenzelite')

  useGSAP(
    () => {
      if (reducedMotion) return
      ScrollTrigger.batch('.project-wrap', {
        start: 'top 88%',
        once: true,
        onEnter: (batch) =>
          gsap.from(batch, {
            opacity: 0,
            y: 56,
            rotateX: 8,
            transformPerspective: 1000,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.12,
            clearProps: 'transform,opacity',
          }),
      })
    },
    { scope: root, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  function open(id, card) {
    setOrigin(card?.getBoundingClientRect() ?? null)
    setOpenId(id)
  }

  function navigate(step) {
    const index = projects.findIndex((project) => project.id === openId)
    setOrigin(null)
    setOpenId(projects[(index + step + projects.length) % projects.length].id)
  }

  return (
    <section
      id="projects"
      ref={root}
      className="relative isolate py-section"
      aria-labelledby="projects-title"
    >
      <div className="projects-backdrop" aria-hidden="true" />
      <div className="container-shell max-w-page">
        <SectionHeader
          index="05"
          eyebrow="Featured work"
          title="Selected projects & case studies."
          id="projects-title"
          lead="Six projects across two companies. Each case study sticks to what I built and what my résumé records."
        />

        <div className="projects-featured">
          <ProjectCard project={featured} variant="featured" onOpen={open} />
        </div>

        <p className="projects-group technical">
          <span aria-hidden="true" />
          Also at Elegant MicroWeb
        </p>
        <div className="projects-pair">
          {microweb.map((project) => (
            <ProjectCard key={project.id} project={project} variant="standard" onOpen={open} />
          ))}
        </div>

        <p className="projects-group technical">
          <span aria-hidden="true" />
          At Defenzelite
        </p>
        <div className="projects-trio">
          {defenzelite.map((project) => (
            <ProjectCard key={project.id} project={project} variant="compact" onOpen={open} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {current && (
          <CaseStudyDialog
            key="case-study"
            project={current}
            origin={origin}
            position={{ total: projects.length }}
            onClose={() => setOpenId(null)}
            onNavigate={navigate}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
