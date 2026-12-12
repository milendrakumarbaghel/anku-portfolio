import { lazy, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, MousePointerClick } from 'lucide-react'
import { ScrollReveal } from '@/components/animations'
import { SectionHeader } from '@/components/common/SectionHeader'
import { TechIcon } from '@/components/ui/TechIcon'
import { LazyScene } from '@/components/three/LazyScene'
import { animation } from '@/config/animation.config'
import { projectById } from '@/data/projects'
import { categoryLabel, skillCategories, skills } from '@/data/skills'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import './skills.css'

const SkillsScene = lazy(() => import('@/scenes/skills/SkillsScene'))
const orbitNodes = skills.filter((skill) => skill.orbit !== undefined)
const orbitIds = new Set(orbitNodes.map((node) => node.id))

// Nodes to highlight for a selection: the skill itself if it orbits, plus related orbit nodes.
function relatedNodesFor(skill) {
  return (skill?.related ?? []).filter((id) => orbitIds.has(id))
}

const ellipses = [
  { rx: 118, ry: 40 },
  { rx: 184, ry: 64 },
  { rx: 252, ry: 88 },
]
const phases = [0.4, 1.3, 2.2]

function fallbackLayout() {
  return Object.fromEntries(
    orbitNodes.map((node) => {
      const group = orbitNodes.filter((item) => item.orbit === node.orbit)
      const angle = (group.indexOf(node) / group.length) * Math.PI * 2 + phases[node.orbit]
      const { rx, ry } = ellipses[node.orbit]
      return [node.id, { x: 300 + Math.cos(angle) * rx, y: 210 + Math.sin(angle) * ry }]
    }),
  )
}
const layout = fallbackLayout()

// Equivalent 2D ecosystem for reduced motion, low-capability devices and WebGL failure.
function OrbitFallback({ selected, category, related, onSelect }) {
  const targets = orbitIds.has(selected) ? [selected, ...related] : related
  return (
    <svg className="skills-fallback" viewBox="0 0 600 420" aria-hidden="true">
      <defs>
        <radialGradient id="skills-core" cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#bdfaff" />
          <stop offset="0.35" stopColor="#00d9ff" />
          <stop offset="1" stopColor="#0b3442" />
        </radialGradient>
      </defs>
      {ellipses.map(({ rx, ry }) => (
        <ellipse key={rx} cx="300" cy="210" rx={rx} ry={ry} className="skills-fallback-orbit" />
      ))}
      {targets.map((id) => (
        <line
          key={id}
          x1="300"
          y1="210"
          x2={layout[id].x}
          y2={layout[id].y}
          className="skills-fallback-beam"
        />
      ))}
      <circle cx="300" cy="210" r="46" className="skills-fallback-shell" />
      <polygon
        points="300,180 326,195 326,225 300,240 274,225 274,195"
        className="skills-fallback-core"
      />
      <circle cx="300" cy="210" r="11" fill="url(#skills-core)" />
      {orbitNodes.map((node) => {
        const { x, y } = layout[node.id]
        const dimmed =
          category !== 'all' && node.category !== category && !targets.includes(node.id)
        return (
          <g
            key={node.id}
            className="skills-fallback-node"
            data-selected={node.id === selected}
            data-dimmed={dimmed}
            onClick={() => onSelect(node.id)}
          >
            <rect x={x - 22} y={y - 22} width="44" height="44" rx="11" />
            <TechIcon name={node.icon} size={22} x={x - 11} y={y - 11} />
            <text x={x} y={y + 38} textAnchor="middle">
              {node.name}
            </text>
          </g>
        )
      })}
    </svg>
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
            <TechIcon name={skill.icon} size={28} />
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
  const related = relatedNodesFor(selected)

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
            <LazyScene
              className="size-full"
              scene={SkillsScene}
              sceneProps={{
                nodes: orbitNodes,
                selected: selectedId,
                category,
                relatedNodes: related,
                onSelect: selectFromScene,
              }}
              fallback={
                <OrbitFallback
                  selected={selectedId}
                  category={category}
                  related={related}
                  onSelect={selectFromScene}
                />
              }
            />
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
                      <TechIcon name={skill.icon} size={16} />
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
