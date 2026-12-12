import { useEffect, useMemo, useReducer } from 'react'
import { architectureEdges, scenarios } from '@/data/architecture'
import { initialSimulation, routeBetween, simulationReducer } from '@/utils/simulation'

const STEP_MS = 1900

export function useArchitectureSimulation() {
  const [state, dispatchRaw] = useReducer(simulationReducer, scenarios[0].id, initialSimulation)
  const scenario = scenarios.find((item) => item.id === state.scenarioId)
  const steps = scenario.steps
  const dispatch = useMemo(
    () => (action) => dispatchRaw({ ...action, length: steps.length }),
    [steps.length],
  )

  useEffect(() => {
    if (state.status !== 'running') return
    const timer = setTimeout(() => dispatch({ type: 'tick' }), STEP_MS)
    return () => clearTimeout(timer)
  }, [state.status, state.step, dispatch])

  const current = state.step >= 0 ? steps[state.step] : null
  const previous = state.step > 0 ? steps[state.step - 1] : null
  const path = useMemo(
    () =>
      current
        ? previous
          ? routeBetween(architectureEdges, previous.node, current.node)
          : [current.node]
        : [],
    [current, previous],
  )

  return { state, scenario, steps, current, path, dispatch }
}
