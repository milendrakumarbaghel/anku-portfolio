// Pure state machine for the architecture request simulation, kept free of React so it can be tested.

export const initialSimulation = (scenarioId) => ({ scenarioId, step: -1, status: 'idle' })

export function simulationReducer(state, action) {
  const last = action.length - 1
  switch (action.type) {
    case 'scenario':
      return initialSimulation(action.scenarioId)
    case 'play':
      if (state.status === 'running') return state
      if (state.status === 'idle' || state.status === 'complete')
        return { ...state, step: 0, status: 'running' }
      return { ...state, status: 'running' }
    case 'pause':
      return state.status === 'running' ? { ...state, status: 'paused' } : state
    case 'tick':
      if (state.status !== 'running') return state
      return state.step >= last
        ? { ...state, status: 'complete' }
        : { ...state, step: state.step + 1 }
    case 'next': {
      const step = Math.min(state.step + 1, last)
      return { ...state, step, status: step === last ? 'complete' : 'paused' }
    }
    case 'previous': {
      if (state.step <= 0) return { ...state, step: 0, status: 'paused' }
      return { ...state, step: state.step - 1, status: 'paused' }
    }
    case 'goto':
      return { ...state, step: action.step, status: action.step === last ? 'complete' : 'paused' }
    case 'reset':
      return initialSimulation(state.scenarioId)
    default:
      return state
  }
}

// Breadth-first route between two nodes over undirected edges. Returns the node ids, inclusive.
export function routeBetween(edges, from, to) {
  if (from === to) return [from]
  const neighbours = new Map()
  for (const [a, b] of edges) {
    if (!neighbours.has(a)) neighbours.set(a, [])
    if (!neighbours.has(b)) neighbours.set(b, [])
    neighbours.get(a).push(b)
    neighbours.get(b).push(a)
  }
  const previous = new Map([[from, null]])
  const queue = [from]
  while (queue.length) {
    const node = queue.shift()
    if (node === to) break
    for (const next of neighbours.get(node) ?? []) {
      if (!previous.has(next)) {
        previous.set(next, node)
        queue.push(next)
      }
    }
  }
  if (!previous.has(to)) return [from, to]
  const path = []
  for (let node = to; node !== null; node = previous.get(node)) path.unshift(node)
  return path
}

// Edges touched while travelling from the previous step to the current one.
export function activeEdges(path) {
  const keys = new Set()
  for (let index = 1; index < path.length; index++) {
    keys.add(edgeKey(path[index - 1], path[index]))
  }
  return keys
}

export const edgeKey = (a, b) => [a, b].sort().join('|')

// Converts a node route into coordinates, inserting any waypoint between consecutive nodes.
export function routePoints(path, positions, waypoints = {}) {
  const points = []
  path.forEach((id, index) => {
    if (index > 0) {
      const waypoint = waypoints[edgeKey(path[index - 1], id)]
      if (waypoint) points.push(waypoint)
    }
    points.push(positions[id])
  })
  return points
}
