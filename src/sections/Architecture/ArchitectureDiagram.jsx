import { motion } from 'motion/react'
import {
  CreditCard,
  Database,
  Globe,
  Layers,
  MonitorSmartphone,
  Network,
  Server,
  Workflow,
} from 'lucide-react'
import { architectureEdges, architectureNodes, edgeWaypoints } from '@/data/architecture'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { edgeKey, routePoints } from '@/utils/simulation'

const icons = {
  client: MonitorSmartphone,
  api: Network,
  controller: Layers,
  service: Server,
  logic: Workflow,
  database: Database,
  'third-party': Globe,
  payment: CreditCard,
}

// Two hand-tuned 2D layouts: a wide diagram that mirrors the 3D scene and a vertical one for phones.
const layouts = {
  wide: {
    viewBox: '0 0 760 340',
    map: ([x, z]) => [380 + x * 58, 170 + z * 52],
    size: [104, 52],
  },
  vertical: {
    viewBox: '0 0 360 460',
    positions: {
      client: [120, 40],
      api: [120, 112],
      controller: [120, 184],
      service: [120, 256],
      logic: [120, 328],
      database: [120, 410],
      'third-party': [280, 256],
      payment: [280, 328],
    },
    waypoints: { 'database|service': [32, 333] },
    size: [112, 46],
  },
}

function resolve(variant) {
  const layout = layouts[variant]
  if (layout.positions)
    return { ...layout, positions: layout.positions, waypoints: layout.waypoints }
  const positions = Object.fromEntries(
    architectureNodes.map((node) => [node.id, layout.map(node.position)]),
  )
  const waypoints = Object.fromEntries(
    Object.entries(edgeWaypoints).map(([key, point]) => [key, layout.map(point)]),
  )
  return { ...layout, positions, waypoints }
}

const resolved = { wide: resolve('wide'), vertical: resolve('vertical') }

export function ArchitectureDiagram({
  variant = 'wide',
  activeNode,
  path,
  stepKey,
  edgeKeys,
  inspected,
  onInspect,
}) {
  const { reducedMotion } = useMotionPreferences()
  const { viewBox, positions, waypoints, size } = resolved[variant]
  const packet = path.length ? routePoints(path, positions, waypoints) : []
  const [width, height] = size

  return (
    <svg className="arch-diagram" data-variant={variant} viewBox={viewBox} aria-hidden="true">
      {architectureEdges.map(([from, to]) => {
        const points = routePoints([from, to], positions, waypoints)
        const d =
          points.length === 3
            ? `M${points[0]} Q${points[1]} ${points[2]}`
            : `M${points[0]} L${points[1]}`
        return (
          <path
            key={`${from}-${to}`}
            d={d}
            className="arch-edge"
            data-active={edgeKeys.has(edgeKey(from, to))}
          />
        )
      })}
      {architectureNodes.map((node) => {
        const [x, y] = positions[node.id]
        const Icon = icons[node.id]
        return (
          <g
            key={node.id}
            className="arch-node"
            data-active={node.id === activeNode}
            data-inspected={node.id === inspected}
            onClick={() => onInspect(node.id)}
          >
            <rect x={x - width / 2} y={y - height / 2} width={width} height={height} rx="12" />
            <Icon x={x - width / 2 + 10} y={y - 9} width={18} height={18} strokeWidth={1.6} />
            <text x={x - width / 2 + 34} y={y + 4}>
              {node.short}
            </text>
          </g>
        )
      })}
      {packet.length > 0 && (
        <motion.circle
          key={stepKey}
          r="7"
          className="arch-packet"
          initial={reducedMotion ? false : { cx: packet[0][0], cy: packet[0][1] }}
          animate={{ cx: packet.map((point) => point[0]), cy: packet.map((point) => point[1]) }}
          transition={{ duration: reducedMotion ? 0 : 0.9, ease: 'easeInOut' }}
        />
      )}
    </svg>
  )
}
