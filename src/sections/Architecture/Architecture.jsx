import { lazy, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Info, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import { ScrollReveal } from '@/components/animations'
import { SectionHeader } from '@/components/common/SectionHeader'
import { LazyScene } from '@/components/three/LazyScene'
import { animation } from '@/config/animation.config'
import { architectureNodes, nodeById, scenarios } from '@/data/architecture'
import { useArchitectureSimulation } from '@/hooks/useArchitectureSimulation'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { activeEdges } from '@/utils/simulation'
import { ArchitectureDiagram } from './ArchitectureDiagram'
import './architecture.css'

const ArchitectureScene = lazy(() => import('@/scenes/architecture/ArchitectureScene'))

const statusLabel = { idle: 'Ready', running: 'Running', paused: 'Paused', complete: 'Complete' }

export function Architecture() {
  const { state, scenario, steps, current, path, dispatch } = useArchitectureSimulation()
  const [inspected, setInspected] = useState(null)
  const wide = useMediaQuery('(min-width: 900px)')
  const { reducedMotion } = useMotionPreferences()
  const edgeKeys = useMemo(() => activeEdges(path), [path])
  const activeNode = current?.node ?? null
  const component = nodeById[inspected ?? activeNode ?? 'api']
  const stepKey = `${state.scenarioId}-${state.step}`
  const running = state.status === 'running'

  const visualProps = { activeNode, path, stepKey, edgeKeys, inspected, onInspect: setInspected }

  function selectScenario(id) {
    setInspected(null)
    dispatch({ type: 'scenario', scenarioId: id })
  }

  function step(type) {
    setInspected(null)
    dispatch({ type })
  }

  const playLabel =
    state.status === 'paused' ? 'Resume' : state.status === 'complete' ? 'Replay' : 'Play request'

  return (
    <section
      id="architecture"
      className="section-surface section-rule relative isolate py-section"
      aria-labelledby="architecture-title"
    >
      <div className="container-shell max-w-page">
        <SectionHeader
          index="06"
          eyebrow="Backend architecture"
          title="Follow a request through the stack."
          id="architecture-title"
          lead="Pick a request, press play and watch it move from the client through a Laravel API, its services and the database — or step through it yourself."
        />
        <ScrollReveal>
          <p className="arch-disclaimer">
            <Info size={16} aria-hidden="true" />
            An educational, conceptual model — not a depiction of any employer’s systems. Every
            payload is fictional and simulated in your browser.
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <div className="arch-scenarios" role="group" aria-label="Choose a request to simulate">
            {scenarios.map((item) => (
              <button
                key={item.id}
                type="button"
                className="arch-scenario"
                aria-pressed={item.id === state.scenarioId}
                onClick={() => selectScenario(item.id)}
              >
                <span className="font-semibold">{item.label}</span>
                <span className="caption text-muted">{item.description}</span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="arch-layout">
          <ScrollReveal className="arch-stage glass-panel">
            <div className="arch-visual">
              {wide ? (
                <LazyScene
                  className="size-full"
                  scene={ArchitectureScene}
                  sceneProps={visualProps}
                  fallback={<ArchitectureDiagram variant="wide" {...visualProps} />}
                />
              ) : (
                <ArchitectureDiagram variant="vertical" {...visualProps} />
              )}
            </div>
            <div className="arch-controls" role="group" aria-label="Simulation controls">
              {running ? (
                <button
                  type="button"
                  className="arch-control"
                  data-primary
                  onClick={() => dispatch({ type: 'pause' })}
                >
                  <Pause size={16} aria-hidden="true" />
                  Pause
                </button>
              ) : (
                <button
                  type="button"
                  className="arch-control"
                  data-primary
                  onClick={() => step('play')}
                >
                  {state.status === 'complete' ? (
                    <RotateCcw size={16} aria-hidden="true" />
                  ) : (
                    <Play size={16} aria-hidden="true" />
                  )}
                  {playLabel}
                </button>
              )}
              <button
                type="button"
                className="arch-control"
                onClick={() => step('previous')}
                disabled={state.step <= 0}
                aria-label="Previous stage"
              >
                <SkipBack size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="arch-control"
                onClick={() => step('next')}
                disabled={state.step >= steps.length - 1}
                aria-label="Next stage"
              >
                <SkipForward size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="arch-control"
                onClick={() => step('reset')}
                disabled={state.status === 'idle'}
              >
                Reset
              </button>
              <p className="arch-status technical" data-status={state.status}>
                <span aria-hidden="true" />
                {statusLabel[state.status]}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal className="arch-panel glass-panel">
            <p className="technical text-muted">
              {current
                ? `Stage ${state.step + 1} of ${steps.length}`
                : `${scenario.label} · ${steps.length} stages`}
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stepKey}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: animation.duration.fast }}
              >
                <h3 className="mt-2 font-display text-h4 font-semibold tracking-[-0.02em]">
                  {current ? current.title : 'Press play or choose a stage'}
                </h3>
                {current && <p className="mt-1 text-accent">{nodeById[current.node].name}</p>}
                <pre className="arch-code" tabIndex={0} aria-label="Simulated request or response">
                  <code>{current ? current.code : steps[0].code}</code>
                </pre>
              </motion.div>
            </AnimatePresence>
            <div className="arch-inspector">
              <p className="technical text-muted">Component</p>
              <p className="mt-1 font-semibold">{component.name}</p>
              <p className="body-sm mt-1 text-secondary">{component.responsibility}</p>
              <div
                className="mt-3 flex flex-wrap gap-2"
                role="group"
                aria-label="Inspect a component"
              >
                {architectureNodes.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    className="arch-chip"
                    aria-pressed={component.id === node.id}
                    onClick={() => setInspected(node.id)}
                  >
                    {node.short}
                  </button>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ol className="arch-steps" aria-label={`${scenario.label} stages`}>
          {steps.map((item, index) => (
            <li key={`${scenario.id}-${index}`}>
              <button
                type="button"
                className="arch-step"
                aria-current={index === state.step ? 'step' : undefined}
                data-done={index < state.step}
                onClick={() => {
                  setInspected(null)
                  dispatch({ type: 'goto', step: index })
                }}
              >
                <span className="technical">{String(index + 1).padStart(2, '0')}</span>
                <span className="font-medium">{nodeById[item.node].short}</span>
                <span className="caption text-muted">{item.title}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="sr-only" aria-live="polite">
          {current
            ? `Stage ${state.step + 1} of ${steps.length}: ${nodeById[current.node].name}, ${current.title}.`
            : ''}
          {state.status === 'complete' ? ' Simulation complete.' : ''}
        </p>
      </div>
    </section>
  )
}
