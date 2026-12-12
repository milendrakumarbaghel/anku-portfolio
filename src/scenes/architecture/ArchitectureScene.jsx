import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import { BoxGeometry, EdgesGeometry, MathUtils, Vector3 } from 'three'
import SceneCanvas from '@/components/three/SceneCanvas'
import { cameras, finishes } from '@/config/scene.config'
import { architectureEdges, architectureNodes, edgeWaypoints, nodeById } from '@/data/architecture'
import { edgeKey, routePoints } from '@/utils/simulation'
import { syncProjectedLabel } from '../shared/LabelSync'
import { Studio } from '../shared/Studio'

// Conceptual isometric architecture. State (active step, packet path, inspection) is owned by the
// Architecture section; this scene only renders it and reports node clicks.

const SCALE = 0.95
const toWorld = ([x, z], y = 0) => new Vector3(x * SCALE, y, z * SCALE)
const cyan = [0.3, 1.9, 2.3]

function useGlow(active) {
  const material = useRef(null)
  useFrame(({ clock }, delta) => {
    if (!material.current) return
    const target = active ? 0.85 + Math.sin(clock.elapsedTime * 6) * 0.15 : 0.25
    material.current.opacity = MathUtils.damp(
      material.current.opacity,
      target,
      6,
      Math.min(delta, 0.05),
    )
  })
  return material
}

function GlowStrip({ active, width = 1.0, y = 0.2, z = 0.61 }) {
  const material = useGlow(active)
  return (
    <mesh position={[0, y, z]}>
      <boxGeometry args={[width, 0.04, 0.01]} />
      <meshBasicMaterial
        ref={material}
        color={cyan}
        toneMapped={false}
        transparent
        opacity={0.25}
      />
    </mesh>
  )
}

const GATEWAY_SIZE = [1.32, 0.72, 1.32]

function Outline({ size, active }) {
  const geometry = useMemo(() => {
    const box = new BoxGeometry(...size)
    const edges = new EdgesGeometry(box)
    box.dispose()
    return edges
  }, [size])
  useEffect(() => () => geometry.dispose(), [geometry])
  const material = useGlow(active)
  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial
        ref={material}
        color={cyan}
        toneMapped={false}
        transparent
        opacity={0.25}
      />
    </lineSegments>
  )
}

function Shape({ kind, active }) {
  const spinner = useRef(null)
  useFrame((_, delta) => {
    if (spinner.current) spinner.current.rotation.y += Math.min(delta, 0.05) * (active ? 2.2 : 0.4)
  })
  switch (kind) {
    case 'client':
      return (
        <group position={[0, 0.12, 0]}>
          <RoundedBox args={[1.3, 0.14, 0.9]} radius={0.05}>
            <meshPhysicalMaterial {...finishes.titanium} />
          </RoundedBox>
          <mesh position={[0, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.12, 0.72]} />
            <meshBasicMaterial
              color={active ? cyan : '#0d2430'}
              toneMapped={false}
              transparent
              opacity={active ? 0.55 : 0.9}
            />
          </mesh>
        </group>
      )
    case 'gateway':
      return (
        <group position={[0, 0.5, 0]}>
          {[-0.3, 0, 0.3].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <boxGeometry args={[1.3, 0.08, 1.3]} />
              <meshPhysicalMaterial {...finishes.glassLite} opacity={0.35} />
            </mesh>
          ))}
          <Outline size={GATEWAY_SIZE} active={active} />
        </group>
      )
    case 'database':
      return (
        <group position={[0, 0.2, 0]}>
          {[0, 0.36, 0.72].map((y) => (
            <group key={y} position={[0, y, 0]}>
              <mesh>
                <cylinderGeometry args={[0.6, 0.6, 0.3, 40]} />
                <meshPhysicalMaterial {...finishes.titanium} clearcoat={1} />
              </mesh>
              <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.5, 0.58, 40]} />
                <meshBasicMaterial
                  color={cyan}
                  toneMapped={false}
                  transparent
                  opacity={active ? 0.9 : 0.25}
                />
              </mesh>
            </group>
          ))}
        </group>
      )
    case 'external':
      return (
        <group position={[0, 0.4, 0]}>
          <mesh>
            <cylinderGeometry args={[0.66, 0.66, 0.8, 6]} />
            <meshPhysicalMaterial {...finishes.obsidian} flatShading />
          </mesh>
          <GlowStrip active={active} width={0.7} y={0.1} z={0.58} />
        </group>
      )
    case 'payment':
      return (
        <group position={[0, 0.4, 0]}>
          <RoundedBox args={[1.2, 0.8, 1.2]} radius={0.08}>
            <meshPhysicalMaterial {...finishes.titanium} />
          </RoundedBox>
          <mesh position={[0, 0.42, 0]} rotation={[-Math.PI / 2, 0, 0.2]}>
            <planeGeometry args={[0.78, 0.48]} />
            <meshBasicMaterial color={active ? cyan : '#164e63'} toneMapped={false} />
          </mesh>
          <GlowStrip active={active} />
        </group>
      )
    case 'core':
      return (
        <group position={[0, 0.45, 0]}>
          <RoundedBox args={[1.25, 0.9, 1.25]} radius={0.08}>
            <meshPhysicalMaterial {...finishes.obsidian} transparent opacity={0.85} />
          </RoundedBox>
          <mesh ref={spinner} position={[0, 0.75, 0]}>
            <octahedronGeometry args={[0.28, 0]} />
            <meshBasicMaterial
              color={active ? cyan : '#0891b2'}
              toneMapped={false}
              wireframe={!active}
            />
          </mesh>
          <GlowStrip active={active} width={1.05} y={0.15} z={0.635} />
        </group>
      )
    default:
      return (
        <group position={[0, 0.4, 0]}>
          <RoundedBox args={[1.2, 0.8, 1.2]} radius={0.08}>
            <meshPhysicalMaterial {...finishes.titanium} />
          </RoundedBox>
          <GlowStrip active={active} />
          <GlowStrip active={active} y={-0.05} width={0.6} />
        </group>
      )
  }
}

function ArchitectureNode({ node, active, onInspect, labelRefs }) {
  const group = useRef(null)
  const labelAnchor = useRef(null)
  useFrame(({ camera, size }, delta) => {
    const target = active ? 1.08 : 1
    group.current.scale.setScalar(
      MathUtils.damp(group.current.scale.x, target, 8, Math.min(delta, 0.05)),
    )
    syncProjectedLabel(labelAnchor.current, labelRefs.current[node.id], camera, size)
  })
  return (
    <group
      ref={group}
      position={toWorld(node.position)}
      onClick={(event) => {
        event.stopPropagation()
        onInspect(node.id)
      }}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = '')}
    >
      <Shape kind={node.kind} active={active} />
      <group ref={labelAnchor} position={[0, 1.55, 0]} />
    </group>
  )
}

const positions = Object.fromEntries(architectureNodes.map((node) => [node.id, node.position]))

function Connection({ from, to, active }) {
  const materials = useRef([])
  const segments = useMemo(() => {
    const points = routePoints([from, to], positions, edgeWaypoints).map((point) =>
      toWorld(point, 0.04),
    )
    return points.slice(1).map((b, index) => {
      const a = points[index]
      return {
        length: a.distanceTo(b),
        middle: a.clone().add(b).multiplyScalar(0.5),
        angle: Math.atan2(b.x - a.x, b.z - a.z),
      }
    })
  }, [from, to])
  useFrame((_, delta) => {
    for (const material of materials.current) {
      if (material)
        material.opacity = MathUtils.damp(
          material.opacity,
          active ? 1 : 0.22,
          6,
          Math.min(delta, 0.05),
        )
    }
  })
  return segments.map((segment, index) => (
    <mesh key={index} position={segment.middle} rotation={[0, segment.angle, 0]}>
      <boxGeometry args={[0.05, 0.02, segment.length + 0.05]} />
      <meshBasicMaterial
        ref={(node) => (materials.current[index] = node)}
        color={cyan}
        toneMapped={false}
        transparent
        opacity={0.22}
      />
    </mesh>
  ))
}

function Packet({ path, stepKey }) {
  const group = useRef(null)
  const progress = useRef(0)
  const points = useMemo(
    () => routePoints(path, positions, edgeWaypoints).map((point) => toWorld(point, 0.55)),
    [path],
  )
  useEffect(() => {
    progress.current = 0
  }, [stepKey])
  useFrame((_, delta) => {
    if (!points.length) {
      group.current.visible = false
      return
    }
    group.current.visible = true
    progress.current = Math.min(1, progress.current + Math.min(delta, 0.05) / 0.9)
    const eased = 1 - (1 - progress.current) ** 3
    const segments = points.length - 1
    if (segments === 0) {
      group.current.position.copy(points[0])
      return
    }
    const scaled = eased * segments
    const index = Math.min(Math.floor(scaled), segments - 1)
    group.current.position.lerpVectors(points[index], points[index + 1], scaled - index)
  })
  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshBasicMaterial color={[1.2, 3, 3.4]} toneMapped={false} />
      </mesh>
      <pointLight color="#00d9ff" intensity={6} distance={3} decay={2} />
    </group>
  )
}

function Rig({ focus }) {
  const look = useMemo(() => new Vector3(), [])
  const goal = useMemo(() => new Vector3(), [])
  useFrame(({ camera, size }, delta) => {
    const step = Math.min(delta, 0.05)
    goal.set(0, 0, 0)
    if (focus) goal.copy(toWorld(nodeById[focus].position)).multiplyScalar(0.25)
    look.lerp(goal, 1 - Math.exp(-2.5 * step))
    const zoom = size.width / size.height < 1.4 ? 1.3 : 1
    camera.position.x = MathUtils.damp(
      camera.position.x,
      (cameras.architecture.position[0] + look.x) * zoom,
      2.5,
      step,
    )
    camera.position.y = MathUtils.damp(
      camera.position.y,
      cameras.architecture.position[1] * zoom,
      2.5,
      step,
    )
    camera.position.z = MathUtils.damp(
      camera.position.z,
      (cameras.architecture.position[2] + look.z) * zoom,
      2.5,
      step,
    )
    camera.lookAt(look)
  })
  return null
}

export default function ArchitectureScene({
  quality,
  activeNode,
  path,
  stepKey,
  edgeKeys,
  inspected,
  onInspect,
  ...canvasProps
}) {
  const labelRefs = useRef({})
  useEffect(() => () => (document.body.style.cursor = ''), [])
  const overlay = architectureNodes.map((node) => (
    <span
      key={node.id}
      ref={(el) => (labelRefs.current[node.id] = el)}
      className="arch-node-label"
      style={{ position: 'absolute', top: 0, left: 0, opacity: 0 }}
      data-active={node.id === activeNode}
      data-inspected={node.id === inspected}
    >
      {node.short}
    </span>
  ))
  return (
    <SceneCanvas
      quality={quality}
      camera={cameras.architecture}
      bloom={0.28}
      overlay={overlay}
      {...canvasProps}
    >
      <Studio />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
        <planeGeometry args={[16, 9]} />
        <meshPhysicalMaterial {...finishes.obsidian} roughness={0.45} transparent opacity={0.85} />
      </mesh>
      <gridHelper args={[16, 32, '#0e3a48', '#13232f']} position={[0, 0, 0]} />
      {architectureEdges.map(([from, to]) => (
        <Connection
          key={`${from}-${to}`}
          from={from}
          to={to}
          active={edgeKeys.has(edgeKey(from, to))}
        />
      ))}
      {architectureNodes.map((node) => (
        <ArchitectureNode
          key={node.id}
          node={node}
          active={node.id === activeNode}
          labelRefs={labelRefs}
          onInspect={onInspect}
        />
      ))}
      <Packet path={path} stepKey={stepKey} />
      <Rig focus={activeNode} />
    </SceneCanvas>
  )
}
