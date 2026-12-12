import { describe, expect, it } from 'vitest'
import { architectureEdges, edgeWaypoints, scenarios } from '@/data/architecture'
import {
  activeEdges,
  edgeKey,
  initialSimulation,
  routeBetween,
  routePoints,
  simulationReducer,
} from '@/utils/simulation'

describe('architecture simulation state machine', () => {
  it('starts idle and advances through steps to complete', () => {
    const fetch = scenarios.find((item) => item.id === 'fetch')
    const len = fetch.steps.length
    let state = initialSimulation(fetch.id)
    expect(state).toEqual({ scenarioId: 'fetch', step: -1, status: 'idle' })

    state = simulationReducer(state, { type: 'play', length: len })
    expect(state).toEqual({ scenarioId: 'fetch', step: 0, status: 'running' })

    // Duplicate play while running is a no-op
    expect(simulationReducer(state, { type: 'play', length: len })).toBe(state)

    state = simulationReducer(state, { type: 'pause', length: len })
    expect(state).toEqual({ scenarioId: 'fetch', step: 0, status: 'paused' })

    state = simulationReducer(state, { type: 'play', length: len })
    expect(state).toEqual({ scenarioId: 'fetch', step: 0, status: 'running' })

    for (let i = 0; i < len - 1; i++) {
      state = simulationReducer(state, { type: 'tick', length: len })
    }
    expect(state).toEqual({ scenarioId: 'fetch', step: len - 1, status: 'running' })

    state = simulationReducer(state, { type: 'tick', length: len })
    expect(state).toEqual({ scenarioId: 'fetch', step: len - 1, status: 'complete' })

    // Replay restarts from step 0
    state = simulationReducer(state, { type: 'play', length: len })
    expect(state).toEqual({ scenarioId: 'fetch', step: 0, status: 'running' })
  })

  it('supports manual next, previous, direct goto, reset, and scenario switching', () => {
    const payment = scenarios.find((item) => item.id === 'payment')
    const len = payment.steps.length
    let state = initialSimulation('fetch')

    state = simulationReducer(state, { type: 'scenario', scenarioId: 'payment', length: len })
    expect(state).toEqual({ scenarioId: 'payment', step: -1, status: 'idle' })

    state = simulationReducer(state, { type: 'next', length: len })
    expect(state).toEqual({ scenarioId: 'payment', step: 0, status: 'paused' })

    state = simulationReducer(state, { type: 'goto', step: 5, length: len })
    expect(state).toEqual({ scenarioId: 'payment', step: 5, status: 'paused' })

    state = simulationReducer(state, { type: 'previous', length: len })
    expect(state).toEqual({ scenarioId: 'payment', step: 4, status: 'paused' })

    state = simulationReducer(state, { type: 'goto', step: len - 1, length: len })
    expect(state).toEqual({ scenarioId: 'payment', step: len - 1, status: 'complete' })

    state = simulationReducer(state, { type: 'reset', length: len })
    expect(state).toEqual({ scenarioId: 'payment', step: -1, status: 'idle' })
  })
})

describe('architecture routing helpers', () => {
  it('computes shortest paths across nodes including payment and database branches', () => {
    expect(routeBetween(architectureEdges, 'client', 'client')).toEqual(['client'])
    expect(routeBetween(architectureEdges, 'logic', 'payment')).toEqual(['logic', 'payment'])
    expect(routeBetween(architectureEdges, 'database', 'client')).toEqual([
      'database',
      'service',
      'controller',
      'api',
      'client',
    ])
  })

  it('extracts sorted edge keys and inserts waypoints to avoid overlaps', () => {
    const path = ['service', 'database']
    expect(activeEdges(path)).toEqual(new Set([edgeKey('database', 'service')]))

    const positions = { service: [1.2, 0], database: [6, 0] }
    const points = routePoints(path, positions, edgeWaypoints)
    expect(points).toEqual([
      [1.2, 0],
      [3.6, -1.45],
      [6, 0],
    ])
  })
})
