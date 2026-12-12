import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Billboard, RoundedBox } from '@react-three/drei'
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  EdgesGeometry,
  IcosahedronGeometry,
  MathUtils,
  Vector3,
} from 'three'
import SceneCanvas from '@/components/three/SceneCanvas'
import { budgets, cameras, finishes } from '@/config/scene.config'
import { DataParticles } from '../shared/DataParticles'
import { syncProjectedLabel } from '../shared/LabelSync'
import { Studio } from '../shared/Studio'
import { iconTexture } from '../shared/textures'

// The DOM controls in the Skills section own selection state. This scene mirrors it:
// selecting a node here calls onSelect, and the HTML list and detail panel update.

const orbits = [
  { radius: 2.3, tilt: 0.16, speed: 0.12, phase: 0.4 },
  { radius: 3.35, tilt: -0.12, speed: -0.085, phase: 1.3 },
  { radius: 4.35, tilt: 0.09, speed: 0.06, phase: 2.2 },
]

function orbitPosition(orbit, angle, target) {
  const x = Math.cos(angle) * orbit.radius
  const z = Math.sin(angle) * orbit.radius
  return target.set(x, z * Math.sin(orbit.tilt), z * Math.cos(orbit.tilt))
}

function Core({ highlight, transmission }) {
  const group = useRef(null)
  const glow = useRef(null)
  const geometry = useMemo(() => new IcosahedronGeometry(0.85, 0), [])
  const edges = useMemo(() => new EdgesGeometry(geometry), [geometry])
  useEffect(
    () => () => {
      geometry.dispose()
      edges.dispose()
    },
    [geometry, edges],
  )
  useFrame(({ clock }, delta) => {
    group.current.rotation.y += Math.min(delta, 0.05) * 0.18
    group.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.2
    const pulse = 1 + Math.sin(clock.elapsedTime * 2.2) * 0.06 + (highlight ? 0.25 : 0)
    glow.current.scale.setScalar(MathUtils.damp(glow.current.scale.x, pulse, 6, delta))
  })
  return (
    <group>
      <group ref={group}>
        <mesh geometry={geometry}>
          <meshPhysicalMaterial
            {...finishes.obsidian}
            flatShading
            clearcoat={1}
            clearcoatRoughness={0.2}
          />
        </mesh>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color="#00d9ff" toneMapped={false} transparent opacity={0.85} />
        </lineSegments>
      </group>
      <mesh ref={glow}>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshBasicMaterial color={[0.4, 2.2, 2.6]} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.3, 48, 48]} />
        {transmission ? (
          <meshPhysicalMaterial {...finishes.glass} thickness={0.4} roughness={0.12} />
        ) : (
          <meshPhysicalMaterial {...finishes.glassLite} opacity={0.12} />
        )}
      </mesh>
      {[0.35, -0.5, 1.2].map((tilt, index) => (
        <mesh key={tilt} rotation={[Math.PI / 2 + tilt, index * 0.8, 0]}>
          <torusGeometry args={[1.55 + index * 0.12, 0.006, 6, 96]} />
          <meshBasicMaterial color="#00d9ff" toneMapped={false} transparent opacity={0.35} />
        </mesh>
      ))}
    </group>
  )
}

function OrbitPath({ orbit }) {
  return (
    <mesh rotation={[Math.PI / 2 - orbit.tilt, 0, 0]}>
      <torusGeometry args={[orbit.radius, 0.008, 6, 160]} />
      <meshBasicMaterial color="#5fd8f0" toneMapped={false} transparent opacity={0.28} />
    </mesh>
  )
}

function Node({ skill, angleOffset, positions, state, onSelect, onHover, speedRef, labelRefs }) {
  const group = useRef(null)
  const backlight = useRef(null)
  const labelAnchor = useRef(null)
  const texture = useMemo(() => iconTexture(skill.icon), [skill.icon])
  const orbit = orbits[skill.orbit]
  const angle = useRef(angleOffset)
  const { selected, related, dimmed, hovered } = state

  useFrame(({ camera, size }, delta) => {
    const step = Math.min(delta, 0.05)
    angle.current += step * orbit.speed * speedRef.current
    const position = orbitPosition(orbit, angle.current + orbit.phase, positions[skill.id])
    group.current.position.copy(position)
    const target = selected ? 1.3 : hovered ? 1.15 : dimmed ? 0.78 : 1
    group.current.scale.setScalar(MathUtils.damp(group.current.scale.x, target, 8, step))
    backlight.current.material.opacity = MathUtils.damp(
      backlight.current.material.opacity,
      selected ? 0.7 : related || hovered ? 0.4 : dimmed ? 0.04 : 0.18,
      8,
      step,
    )
    syncProjectedLabel(labelAnchor.current, labelRefs.current[skill.id], camera, size)
  })

  return (
    <group
      ref={group}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(skill.id)
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        onHover(skill.id)
      }}
      onPointerOut={() => onHover(null)}
    >
      <Billboard>
        <mesh ref={backlight} position={[0, 0, -0.08]}>
          <planeGeometry args={[0.86, 0.86]} />
          <meshBasicMaterial
            color="#00d9ff"
            transparent
            opacity={0.18}
            blending={AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <RoundedBox args={[0.7, 0.7, 0.14]} radius={0.12} smoothness={3}>
          <meshPhysicalMaterial {...finishes.titanium} clearcoat={1} clearcoatRoughness={0.2} />
        </RoundedBox>
        <mesh position={[0, 0, 0.075]}>
          <planeGeometry args={[0.46, 0.46]} />
          <meshBasicMaterial
            map={texture}
            transparent
            depthWrite={false}
            opacity={dimmed ? 0.35 : 1}
          />
        </mesh>
        <group ref={labelAnchor} position={[0, -0.62, 0]} />
      </Billboard>
    </group>
  )
}

// Beams run from the core to each highlighted node; a pulse travels along each one.
function Beams({ targets, positions }) {
  const lines = useRef([])
  const pulses = useRef([])
  const geometries = useMemo(
    () =>
      Array.from({ length: 4 }, () => {
        const geometry = new BufferGeometry()
        geometry.setAttribute('position', new BufferAttribute(new Float32Array(6), 3))
        return geometry
      }),
    [],
  )
  useEffect(() => () => geometries.forEach((geometry) => geometry.dispose()), [geometries])
  const origin = useMemo(() => new Vector3(), [])

  useFrame(({ clock }) => {
    geometries.forEach((geometry, index) => {
      const target = positions[targets[index]]
      const line = lines.current[index]
      const pulse = pulses.current[index]
      line.visible = pulse.visible = Boolean(target)
      if (!target) return
      const array = geometry.attributes.position.array
      array.set([origin.x, origin.y, origin.z, target.x, target.y, target.z])
      geometry.attributes.position.needsUpdate = true
      const t = (clock.elapsedTime * 0.6 + index * 0.25) % 1
      pulse.position.lerpVectors(origin, target, t)
    })
  })

  return geometries.map((geometry, index) => (
    <group key={index}>
      <line ref={(node) => (lines.current[index] = node)} geometry={geometry}>
        <lineBasicMaterial color={[0.3, 1.8, 2.2]} toneMapped={false} transparent opacity={0.8} />
      </line>
      <mesh ref={(node) => (pulses.current[index] = node)}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshBasicMaterial color={[0.8, 2.6, 3]} toneMapped={false} />
      </mesh>
    </group>
  ))
}

function Rig({ focus, positions, speedRef, busy }) {
  const look = useMemo(() => new Vector3(), [])
  const goal = useMemo(() => new Vector3(), [])
  useFrame(({ camera, pointer, size }, delta) => {
    const step = Math.min(delta, 0.05)
    speedRef.current = MathUtils.damp(speedRef.current, busy ? 0.2 : 1, 3, step)
    const target = focus ? positions[focus] : null
    const narrow = size.width / size.height < 1
    const distance = narrow ? 16 : 12.5
    const goalX = (target ? target.x * 0.28 : 0) + pointer.x * 0.5
    const goalY = 2.6 + (target ? target.y * 0.3 : 0) + pointer.y * 0.3
    camera.position.x = MathUtils.damp(camera.position.x, goalX, 2.5, step)
    camera.position.y = MathUtils.damp(camera.position.y, goalY, 2.5, step)
    camera.position.z = MathUtils.damp(camera.position.z, distance - (target ? 1.2 : 0), 2.5, step)
    goal.set(0, 0, 0)
    if (target) goal.copy(target).multiplyScalar(0.3)
    look.lerp(goal, 1 - Math.exp(-3 * step))
    camera.lookAt(look)
  })
  return null
}

export default function SkillsScene({
  quality,
  nodes,
  selected,
  category,
  relatedNodes,
  onSelect,
  ...canvasProps
}) {
  const [hovered, setHovered] = useState(null)
  const speedRef = useRef(1)
  const labelRefs = useRef({})
  const positions = useMemo(
    () => Object.fromEntries(nodes.map((node) => [node.id, new Vector3()])),
    [nodes],
  )
  const budget = budgets[quality] ?? budgets.low
  const selectedNode = nodes.some((node) => node.id === selected) ? selected : null
  const beamTargets = selectedNode
    ? [selectedNode, ...relatedNodes.filter((id) => id !== selectedNode)]
    : relatedNodes

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : ''
    return () => {
      document.body.style.cursor = ''
    }
  }, [hovered])

  const perOrbit = orbits.map((_, index) => nodes.filter((node) => node.orbit === index))

  const overlay = nodes.map((skill) => {
    const isSelected = skill.id === selected
    const isDimmed =
      category !== 'all' &&
      skill.category !== category &&
      !relatedNodes.includes(skill.id) &&
      !isSelected
    return (
      <span
        key={skill.id}
        ref={(el) => (labelRefs.current[skill.id] = el)}
        className="skill-node-label"
        style={{ position: 'absolute', top: 0, left: 0, opacity: 0 }}
        data-state={isSelected ? 'selected' : isDimmed ? 'dimmed' : 'idle'}
      >
        {skill.name}
      </span>
    )
  })

  return (
    <SceneCanvas
      quality={quality}
      camera={cameras.skills}
      bloom={0.3}
      overlay={overlay}
      {...canvasProps}
    >
      {({ lightweight }) => (
        <>
          <Studio />
          <pointLight position={[0, 0, 0]} color="#00d9ff" intensity={18} distance={7} decay={2} />
          <Core highlight={!selectedNode} transmission={budget.transmission && !lightweight} />
          {orbits.map((orbit) => (
            <OrbitPath key={orbit.radius} orbit={orbit} />
          ))}
          {perOrbit.flatMap((group) =>
            group.map((skill, index) => (
              <Node
                key={skill.id}
                skill={skill}
                angleOffset={(index / group.length) * Math.PI * 2}
                positions={positions}
                speedRef={speedRef}
                labelRefs={labelRefs}
                onSelect={onSelect}
                onHover={setHovered}
                state={{
                  selected: skill.id === selected,
                  related: relatedNodes.includes(skill.id),
                  hovered: skill.id === hovered,
                  dimmed:
                    category !== 'all' &&
                    skill.category !== category &&
                    !relatedNodes.includes(skill.id) &&
                    skill.id !== selected,
                }}
              />
            )),
          )}
          <Beams targets={beamTargets.slice(0, 4)} positions={positions} />
          <Rig
            focus={selectedNode}
            positions={positions}
            speedRef={speedRef}
            busy={Boolean(hovered || selectedNode)}
          />
          <DataParticles
            count={lightweight ? 60 : Math.round(budget.particles * 0.6)}
            radius={5.5}
            height={6}
            size={0.04}
            opacity={0.45}
          />
        </>
      )}
    </SceneCanvas>
  )
}
