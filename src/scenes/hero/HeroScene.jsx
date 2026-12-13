import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'
import SceneCanvas from '@/components/three/SceneCanvas'
import { budgets, cameras, finishes } from '@/config/scene.config'
import { DataParticles } from '../shared/DataParticles'
import { Studio } from '../shared/Studio'

// Everything here renders behind the DOM portrait, so nothing can cover Ankita's face.
// The scene reads three mutable inputs owned elsewhere:
//   intro.current   { rings } 0→1, tweened by the hero GSAP timeline
//   scroll.current  { progress } 0→1, written by the hero ScrollTrigger
//   pointer.current { x, y } -1→1, written by a pointer listener on the hero section

function Ring({
  radius,
  tube,
  tilt,
  arc = Math.PI * 2,
  spin,
  edge = 1,
  intro,
  delay = 0,
  segments,
}) {
  const group = useRef(null)
  const spinner = useRef(null)
  useFrame((_, delta) => {
    const assembled = MathUtils.clamp((intro.current.rings - delay) / (1 - delay || 1), 0, 1)
    const eased = 1 - (1 - assembled) ** 3
    group.current.scale.setScalar(0.55 + eased * 0.45)
    group.current.visible = assembled > 0.001
    spinner.current.rotation.z += Math.min(delta, 0.05) * spin
  })
  return (
    <group ref={group} rotation={tilt}>
      <group ref={spinner}>
        <mesh>
          <torusGeometry args={[radius, tube, 12, segments, arc]} />
          <meshPhysicalMaterial
            {...finishes.titanium}
            color="#415769"
            clearcoat={0.55}
            clearcoatRoughness={0.24}
          />
        </mesh>
        <mesh position={[0, 0, tube * 0.96]}>
          <torusGeometry args={[radius, tube * 0.24, 8, segments, arc]} />
          <meshBasicMaterial color="#47e6ff" toneMapped={false} transparent opacity={0.85 * edge} />
        </mesh>
        {arc < Math.PI * 2 && (
          <mesh position={[radius, 0, 0]}>
            <sphereGeometry args={[tube * 1.55, 16, 12]} />
            <meshBasicMaterial color={[1.3, 2.8, 3.2]} toneMapped={false} />
          </mesh>
        )}
      </group>
    </group>
  )
}

function GlassShard({ position, scale, speed }) {
  const shard = useRef(null)
  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05) * speed
    shard.current.rotation.x += step
    shard.current.rotation.y += step * 0.7
  })
  return (
    <group ref={shard} position={position} scale={scale}>
      <mesh>
        <octahedronGeometry args={[0.8]} />
        <meshStandardMaterial color="#2698af" metalness={0.74} roughness={0.2} flatShading />
      </mesh>
      <mesh>
        <octahedronGeometry />
        <meshPhysicalMaterial
          {...finishes.glassLite}
          opacity={0.38}
          flatShading
          depthWrite={false}
        />
      </mesh>
      <mesh>
        <octahedronGeometry />
        <meshBasicMaterial color="#83eaff" wireframe transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

function Rig({ pointer, scroll, children }) {
  const group = useRef(null)
  const light = useRef(null)
  useFrame(({ camera, size }, delta) => {
    const step = Math.min(delta, 0.05)
    // Narrow canvases (phones) show less width, so the composition scales down to stay framed.
    group.current.scale.setScalar(Math.min(1, size.width / size.height / 1.13))
    const { x, y } = pointer.current
    const progress = scroll.current.progress
    camera.position.x = MathUtils.damp(camera.position.x, x * 0.55, 3, step)
    camera.position.y = MathUtils.damp(camera.position.y, 0.2 + y * 0.35 + progress * 1.4, 3, step)
    camera.position.z = MathUtils.damp(camera.position.z, 11 + progress * 3, 3, step)
    camera.lookAt(0, progress * 0.6, 0)
    group.current.rotation.y = MathUtils.damp(
      group.current.rotation.y,
      x * 0.12 + progress * 0.5,
      3,
      step,
    )
    light.current.position.x = MathUtils.damp(light.current.position.x, x * 4, 5, step)
    light.current.position.y = MathUtils.damp(light.current.position.y, y * 3, 5, step)
  })
  return (
    <>
      <pointLight
        ref={light}
        position={[0, 0, 2.5]}
        color="#00d9ff"
        intensity={14}
        distance={9}
        decay={2}
      />
      <group ref={group}>{children}</group>
    </>
  )
}

export default function HeroScene({ quality, intro, scroll, pointer, ...canvasProps }) {
  return (
    <SceneCanvas quality={quality} camera={cameras.hero} bloom={0.35} {...canvasProps}>
      {({ lightweight }) => {
        const budget = lightweight ? budgets.low : budgets.high
        return (
          <>
            <Studio />
            <Rig pointer={pointer} scroll={scroll}>
              <group position={[0, -0.55, -0.6]}>
                <Ring
                  radius={2.75}
                  tube={0.039}
                  tilt={[Math.PI / 2 - 0.3, 0, 0.08]}
                  spin={0.06}
                  intro={intro}
                  segments={budget.segments}
                />
                <Ring
                  radius={2.2}
                  tube={0.03}
                  tilt={[Math.PI / 2 - 0.55, 0.25, -0.3]}
                  arc={Math.PI * 1.55}
                  spin={-0.11}
                  edge={0.8}
                  intro={intro}
                  delay={0.15}
                  segments={budget.segments}
                />
                <Ring
                  radius={3.15}
                  tube={0.024}
                  tilt={[Math.PI / 2 - 0.23, -0.2, 0.22]}
                  arc={Math.PI * 1.1}
                  spin={0.04}
                  edge={0.6}
                  intro={intro}
                  delay={0.3}
                  segments={budget.segments}
                />
              </group>
              <GlassShard position={[-1.8, -2.35, 0.6]} scale={0.22} speed={0.22} />
              <GlassShard position={[1.02, 2.72, -0.9]} scale={0.165} speed={-0.18} />
              <GlassShard position={[-2.2, 2.95, -1.4]} scale={0.13} speed={0.3} />
              <DataParticles count={budget.particles} radius={4.2} height={7.5} />
            </Rig>
          </>
        )
      }}
    </SceneCanvas>
  )
}
