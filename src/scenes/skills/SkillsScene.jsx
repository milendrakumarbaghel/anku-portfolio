import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { IcosahedronGeometry, MathUtils, Vector3 } from 'three'
import SceneCanvas from '@/components/three/SceneCanvas'
import { budgets, cameras, finishes } from '@/config/scene.config'
import { DataParticles } from '../shared/DataParticles'
import { Studio } from '../shared/Studio'

// Inset each metal facet towards its centre to expose the illuminated inner shell.
// Real gaps give the seams a consistent width in perspective, including at the rim.
function createFacets() {
  const geometry = new IcosahedronGeometry(1, 0)
  const vertices = geometry.getAttribute('position')
  const centre = new Vector3()
  const vertex = new Vector3()
  for (let face = 0; face < vertices.count; face += 3) {
    centre.setScalar(0)
    for (let i = 0; i < 3; i++) centre.add(vertex.fromBufferAttribute(vertices, face + i))
    centre.divideScalar(3)
    for (let i = 0; i < 3; i++) {
      vertex.fromBufferAttribute(vertices, face + i).lerp(centre, 0.055)
      vertices.setXYZ(face + i, vertex.x, vertex.y, vertex.z)
    }
  }
  return geometry
}

function Gimbal({ radius, rotation, direction }) {
  const ring = useRef(null)
  useFrame((_, delta) => {
    ring.current.rotation.z += Math.min(delta, 0.05) * direction * 0.38
  })
  return (
    <group rotation={rotation}>
      <group ref={ring}>
        <mesh>
          <torusGeometry args={[radius, 0.026, 10, 144]} />
          <meshStandardMaterial {...finishes.brushed} />
        </mesh>
        <mesh>
          <torusGeometry args={[radius + 0.025, 0.012, 8, 80, Math.PI]} />
          <meshBasicMaterial color={[0.05, 1.4, 1.8]} toneMapped={false} />
        </mesh>
        <mesh position={[radius, 0, 0]}>
          <sphereGeometry args={[0.05, 16, 12]} />
          <meshBasicMaterial color={[1, 2.1, 2.6]} toneMapped={false} />
        </mesh>
      </group>
    </group>
  )
}

function Core() {
  const rotor = useRef(null)
  const facets = useMemo(() => createFacets(), [])
  useEffect(() => () => facets.dispose(), [facets])
  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05)
    rotor.current.rotation.y += step * 0.21
    rotor.current.rotation.x += step * 0.08
  })
  return (
    <group>
      <group ref={rotor}>
        <mesh>
          <icosahedronGeometry args={[0.98, 0]} />
          <meshBasicMaterial color={[0.09, 1.5, 2]} toneMapped={false} />
        </mesh>
        <mesh geometry={facets}>
          <meshPhysicalMaterial
            {...finishes.titanium}
            color="#267189"
            metalness={0.65}
            flatShading
            clearcoat={0.8}
            clearcoatRoughness={0.18}
          />
        </mesh>
      </group>
      <mesh>
        <sphereGeometry args={[1.06, 64, 48]} />
        <meshPhysicalMaterial {...finishes.glassLite} opacity={0.11} depthWrite={false} />
      </mesh>
      <Gimbal radius={1.18} rotation={[1.07, 0.2, 0.58]} direction={1} />
      <Gimbal radius={1.34} rotation={[0.9, -0.65, -1.2]} direction={-1} />
    </group>
  )
}

// The canvas controls the shared phase and beam pulse. They freeze with the scene when
// offscreen or hidden, and stay at rest if WebGL is unavailable or motion is reduced.
function OrbitRig({ plane, focus, paused }) {
  const phase = useRef(0)
  const pulse = useRef(0)
  useFrame(({ camera, pointer, size }, delta) => {
    const step = Math.min(delta, 0.05)
    if (!paused) {
      phase.current += step * 0.048
      plane.current?.style.setProperty('--phase', `${phase.current}rad`)
    }
    pulse.current = (pulse.current + step * 0.48) % 1
    plane.current?.style.setProperty('--pulse', -pulse.current)

    // Follow the selected direction while keeping the core centred inside the closest track.
    const angle = (focus ?? 0) + phase.current
    const strength = focus === undefined ? 0 : 2.1
    const distance = cameras.skills.position[2] * Math.max(1, size.height / size.width)
    camera.position.x = MathUtils.damp(
      camera.position.x,
      strength * Math.cos(angle) + pointer.x,
      3,
      step,
    )
    camera.position.y = MathUtils.damp(
      camera.position.y,
      -strength * Math.sin(angle) + pointer.y,
      3,
      step,
    )
    camera.position.z = distance
    camera.lookAt(0, 0, 0)
  })
  return null
}

export default function SkillsScene({ quality, plane, focus, paused, ...canvasProps }) {
  const budget = budgets[quality] ?? budgets.low
  return (
    <SceneCanvas quality={quality} camera={cameras.skills} bloom={0.28} {...canvasProps}>
      {({ lightweight }) => (
        <>
          <Studio />
          <directionalLight position={[3, 5, 4]} color="#d0faff" intensity={2.2} />
          <directionalLight position={[-4, -2, -2]} color="#00d9ff" intensity={2.5} />
          <Core />
          <OrbitRig plane={plane} focus={focus} paused={paused} />
          <DataParticles
            count={lightweight ? 60 : Math.round(budget.particles * 0.6)}
            radius={5.5}
            height={7}
            size={0.04}
            opacity={0.45}
          />
        </>
      )}
    </SceneCanvas>
  )
}
