import { lazy, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, MousePointerClick } from 'lucide-react'
import { ScrollReveal } from '@/components/animations'
import { SectionHeader } from '@/components/common/SectionHeader'
import { TechIcon } from '@/components/ui/TechIcon'
import { TechTile } from '@/components/ui/TechTile'
import { LazyScene } from '@/components/three/LazyScene'
import { animation } from '@/config/animation.config'
import { projectById } from '@/data/projects'
import { categoryLabel, skillCategories, skills } from '@/data/skills'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import './skills.css'

const SkillsScene = lazy(() => import('@/scenes/skills/SkillsScene'))
// All three tracks share one phase. Equal angular slots keep neighbouring buttons apart
// throughout a full revolution, even when their radii differ or the stage is tall.
const radii = [0.86, 0.93, 1]
const orbitNodes = skills
  .filter((skill) => skill.orbit !== undefined)
  .map((skill, index, group) => ({
    ...skill,
    radius: radii[skill.orbit],
    offset: ((index - 0.5) / group.length - 0.25) * 2 * Math.PI,
  }))

function OrbitFallback() {
  return (
    <svg className="skills-fallback" viewBox="-100 -100 200 200" aria-hidden="true">
      <defs>
        <radialGradient id="skills-glass" cx="0.33" cy="0.24" r="0.76">
          <stop stopColor="#dffbff" stopOpacity="0.46" />
          <stop offset="0.35" stopColor="#00d9ff" stopOpacity="0.16" />
          <stop offset="0.8" stopColor="#0a1823" stopOpacity="0.35" />
          <stop offset="1" stopColor="#00d9ff" stopOpacity="0.32" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#79ebff" strokeWidth="1.4">
        <ellipse rx="95" ry="48" transform="rotate(40)" opacity="0.6" />
        <circle r="75" fill="url(#skills-glass)" />
        <g strokeLinejoin="round">
          <path d="M0-61 54-30 54 30 0 61-54 30-54-30Z" fill="#0a263a" />
          <path d="M0-61 28-16-28-16Z" fill="#46768a" />
          <path d="M0-61 54-30 28-16ZM-54-30-28-16-54 30Z" fill="#21667e" />
          <path d="M-28-16 28-16 0 33Z" fill="#0e4259" />
          <path d="M-54-30-28-16 0 33-54 30ZM54-30 28-16 0 33 54 30Z" fill="#071720" />
          <path d="M0 33V61" />
        </g>
        <ellipse rx="94" ry="41" transform="rotate(-33)" />
      </g>
    </svg>
  )
}

function SkillOrbit({ selected, category, onSelect }) {
  const plane = useRef(null)
  const [hovered, setHovered] = useState(null)
  const [focused, setFocused] = useState(null)
  const target = orbitNodes.find((node) => node.id === (focused || hovered || selected.id))
  const active = (node) => node.id === selected.id || selected.related?.includes(node.id)

  return (
    <div className="skills-system">
      <div ref={plane} className="skills-plane">
        <svg
          className="skills-tracks"
          viewBox="-100 -100 200 200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="skills-track" x2="0.85" y2="1">
              <stop stopColor="#7aeaff" stopOpacity="0.55" />
              <stop offset="0.42" stopColor="#0891b2" stopOpacity="0.24" />
              <stop offset="0.85" stopColor="#00d9ff" stopOpacity="0.58" />
              <stop offset="1" stopColor="#c1faff" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          <g transform="matrix(1 -0.1 0 1 0 0)">
            {radii.map((radius) => (
              <circle key={radius} r={radius * 100} fill="none" stroke="url(#skills-track)" />
            ))}
            {orbitNodes.filter(active).map((node) => (
              <g key={node.id} className="skills-beam" style={{ '--offset': `${node.offset}rad` }}>
                <line x2={node.radius * 100} />
                <line x2={node.radius * 100} pathLength="1" className="skills-pulse" />
              </g>
            ))}
          </g>
        </svg>
        {orbitNodes.map((node) => (
          <button
            key={node.id}
            className="skills-node"
            type="button"
            style={{ '--offset': `${node.offset}rad`, '--radius': node.radius }}
            data-dimmed={category !== 'all' && node.category !== category && !active(node)}
            aria-label={`Select ${node.name}`}
            aria-pressed={node.id === selected.id}
            aria-controls="skill-detail"
            onClick={() => onSelect(node.id)}
            onPointerEnter={(event) => {
              if (event.pointerType !== 'touch') setHovered(node.id)
            }}
            onPointerLeave={() => setHovered(null)}
            onFocus={(event) => {
              if (event.currentTarget.matches(':focus-visible')) setFocused(node.id)
            }}
            onBlur={() => setFocused(null)}
          >
            <TechTile name={node.icon} label={node.name} data-selected={node.id === selected.id} />
          </button>
        ))}
      </div>
      <LazyScene
        className="size-full"
        scene={SkillsScene}
        sceneProps={{ plane, focus: target?.offset, paused: Boolean(focused || hovered) }}
        fallback={<OrbitFallback />}
      />
    </div>
  )
}

function SkillDetail({ skill }) {
  const { reducedMotion } = useMotionPreferences()
  const projects = skill.projects.map((id) => projectById[id]).filter(Boolean)
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={skill.id}
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: animation.duration.fast, ease: animation.ease }}
      >
        <div className="flex items-center gap-4">
          <span className="skills-detail-icon">
            <TechIcon name={skill.icon} size={32} />
          </span>
          <div>
            <p className="technical text-accent">{categoryLabel[skill.category]}</p>
            <h3 className="font-display text-h4 font-semibold tracking-[-0.02em]">{skill.name}</h3>
          </div>
        </div>
        <p className="mt-5 text-secondary">{skill.application}</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <h4 className="technical text-muted">Capabilities</h4>
            <ul className="mt-3 grid gap-2">
              {skill.capabilities.map((item) => (
                <li key={item} className="skills-detail-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="technical text-muted">Related work</h4>
            {projects.length ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {projects.map((project) => (
                  <li key={project.id}>
                    <a href="#projects" className="chip hover:border-line-accent hover:text-accent">
                      {project.name}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="body-sm mt-3 text-muted">Applied across day-to-day development work.</p>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export function Skills() {
  const [category, setCategory] = useState('all')
  const [selectedId, setSelectedId] = useState('laravel')
  const visible = useMemo(
    () => (category === 'all' ? skills : skills.filter((skill) => skill.category === category)),
    [category],
  )
  const selected = skills.find((skill) => skill.id === selectedId)

  function choose(nextCategory) {
    setCategory(nextCategory)
    if (nextCategory !== 'all' && selected.category !== nextCategory) {
      setSelectedId(skills.find((skill) => skill.category === nextCategory).id)
    }
  }

  function selectFromScene(id) {
    setSelectedId(id)
    const skill = skills.find((item) => item.id === id)
    if (category !== 'all' && skill.category !== category) setCategory('all')
  }

  return (
    <section
      id="skills"
      className="relative isolate overflow-clip py-section"
      aria-labelledby="skills-title"
    >
      <div className="skills-backdrop" aria-hidden="true" />
      <div className="container-shell max-w-page">
        <SectionHeader
          index="03"
          eyebrow="Technical universe"
          title="The stack behind the systems."
          id="skills-title"
          lead="Select a technology to see how I apply it and where it appears in my work. No proficiency bars — just context."
        />

        <ScrollReveal>
          <div className="skills-filters" role="group" aria-label="Filter skills by category">
            {skillCategories.map((item) => (
              <button
                key={item.id}
                type="button"
                className="skills-filter"
                aria-pressed={category === item.id}
                onClick={() => choose(item.id)}
              >
                {category === item.id && (
                  <motion.span
                    layoutId="skills-filter"
                    className="skills-filter-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="skills-layout">
          <ScrollReveal className="skills-stage glass-panel">
            <SkillOrbit selected={selected} category={category} onSelect={selectFromScene} />
            <p className="skills-hint technical">
              <MousePointerClick size={14} aria-hidden="true" />
              Select a node or use the list
            </p>
          </ScrollReveal>

          <div className="skills-side">
            <ScrollReveal>
              <ul className="skills-list" aria-label={`${categoryLabel[category]} technologies`}>
                {visible.map((skill) => (
                  <li key={skill.id}>
                    <button
                      type="button"
                      className="skills-item"
                      aria-pressed={skill.id === selectedId}
                      aria-controls="skill-detail"
                      onClick={() => setSelectedId(skill.id)}
                    >
                      <TechIcon name={skill.icon} size={20} />
                      {skill.name}
                    </button>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal>
              <div id="skill-detail" className="skills-detail glass-panel" aria-live="polite">
                <SkillDetail skill={selected} />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
