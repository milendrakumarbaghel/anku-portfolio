import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, RoundedBox } from '@react-three/drei'
import { AdditiveBlending, DoubleSide, MathUtils } from 'three'
import SceneCanvas from '@/components/three/SceneCanvas'
import { budgets, cameras, finishes } from '@/config/scene.config'
import { hero } from '@/data/profile'
import { DataParticles } from '../shared/DataParticles'
import { Studio } from '../shared/Studio'
import { panelTexture, tokenTexture } from '../shared/textures'

// Everything here renders behind the DOM portrait, so nothing can cover Ankita's face.
// The scene reads three mutable inputs owned elsewhere:
//   intro.current   { rings, tokens } 0→1, tweened by the hero GSAP timeline
//   scroll.current  { progress } 0→1, written by the hero ScrollTrigger
//   pointer.current { x, y } -1→1, written by a pointer listener on the hero section

const tokenLayout = {
  php: { position: [-2.35, 1.32, 0.3], rotation: [0.05, 0.38, -0.06] },
  mysql: { position: [-2.55, -0.75, 0.1], rotation: [-0.04, 0.42, 0.05] },
  laravel: { position: [2.32, 1.62, 0.2], rotation: [0.06, -0.4, 0.05] },
  rest: { position: [2.58, 0.05, 0.45], rotation: [0, -0.44, -0.04] },
  javascript: { position: [2.25, -1.52, 0.1], rotation: [-0.05, -0.36, 0.05] },
}

const panels = [
  {
    key: 'routes',
    position: [-1.75, 0.75, -1.9],
    rotation: [0, 0.34, 0],
    size: [2.5, 1.56],
    content: {
      title: 'routes/api.php',
      lines: [
        ["Route::prefix('v1')->group(function () {", 'accent'],
        ["  Route::get('matches', [MatchController::class, 'index']);", ''],
        ["  Route::post('entries', [EntryController::class, 'store']);", ''],
        ["  Route::post('payments', [PaymentController::class, 'store']);", ''],
        ['});', 'accent'],
        ['// illustrative example', 'muted'],
      ],
    },
  },
  {
    key: 'response',
    position: [1.95, -0.5, -2.3],
    rotation: [0, -0.4, 0],
    size: [2.1, 1.31],
    content: {
      title: 'response.json',
      lines: [
        ['{', 'accent'],
        ['  "status": "ok",', ''],
        ['  "data": { "id": "demo-101" },', ''],
        ['  "simulated": true', ''],
        ['}', 'accent'],
      ],
    },
  },
]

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
          <torusGeometry args={[radius, tube, 20, segments, arc]} />
          <meshPhysicalMaterial {...finishes.titanium} clearcoat={0.6} clearcoatRoughness={0.25} />
        </mesh>
        <mesh position={[0, 0, tube * 0.9]}>
          <torusGeometry args={[radius, tube * 0.18, 8, segments, arc]} />
          <meshBasicMaterial color="#00d9ff" toneMapped={false} transparent opacity={0.9 * edge} />
        </mesh>
      </group>
    </group>
  )
}

function Token({ name, index, intro }) {
  const group = useRef(null)
  const texture = useMemo(() => tokenTexture(name), [name])
  const layout = tokenLayout[name]
  useFrame(() => {
    const start = index * 0.12
    const progress = MathUtils.clamp((intro.current.tokens - start) / 0.5, 0, 1)
    const eased = 1 - (1 - progress) ** 3
    group.current.scale.setScalar(eased)
    group.current.visible = progress > 0.001
  })
  return (
    <group ref={group} position={layout.position} rotation={layout.rotation}>
      <Float
        speed={1.1 + index * 0.13}
        rotationIntensity={0.22}
        floatIntensity={0.35}
        floatingRange={[-0.08, 0.08]}
      >
        {/* Cyan backlight gives the titanium token an illuminated edge. */}
        <mesh position={[0, 0, -0.1]}>
          <planeGeometry args={[0.98, 0.98]} />
          <meshBasicMaterial
            color="#00d9ff"
            transparent
            opacity={0.28}
            blending={AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
        <RoundedBox args={[0.86, 0.86, 0.16]} radius={0.12} smoothness={4}>
          <meshPhysicalMaterial {...finishes.titanium} clearcoat={1} clearcoatRoughness={0.18} />
        </RoundedBox>
        <mesh position={[0, 0, 0.083]}>
          <planeGeometry args={[0.66, 0.66]} />
          <meshBasicMaterial map={texture} transparent depthWrite={false} />
        </mesh>
      </Float>
    </group>
  )
}

function Panel({ position, rotation, size, content, intro, index }) {
  const mesh = useRef(null)
  const texture = useMemo(() => panelTexture(content.title, content), [content])
  useFrame(({ clock }) => {
    const progress = MathUtils.clamp(intro.current.tokens * 1.4 - index * 0.2, 0, 1)
    mesh.current.material.opacity =
      progress * (0.82 + Math.sin(clock.elapsedTime * 1.4 + index) * 0.04)
    mesh.current.position.y = position[1] + Math.sin(clock.elapsedTime * 0.5 + index * 2) * 0.06
  })
  return (
    <mesh ref={mesh} position={position} rotation={rotation}>
      <planeGeometry args={size} />
      <meshBasicMaterial
        map={texture}
        transparent
        opacity={0}
        depthWrite={false}
        side={DoubleSide}
      />
    </mesh>
  )
}

function GlassShard({ position, scale, transmission, speed }) {
  const mesh = useRef(null)
  useFrame((_, delta) => {
    mesh.current.rotation.x += delta * speed
    mesh.current.rotation.y += delta * speed * 0.7
  })
  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <octahedronGeometry args={[1, 0]} />
      {transmission ? (
        <meshPhysicalMaterial {...finishes.glass} thickness={0.6} />
      ) : (
        <meshPhysicalMaterial {...finishes.glassLite} />
      )}
    </mesh>
  )
}

function Rig({ pointer, scroll, children }) {
  const group = useRef(null)
  const light = useRef(null)
  useFrame(({ camera, size }, delta) => {
    const step = Math.min(delta, 0.05)
    // Narrow canvases (phones) show less width, so the composition scales down to stay framed.
    group.current.scale.setScalar(Math.min(1, size.width / size.height / 1.05))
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
    light.current.position.set(x * 4, y * 3, 2.5)
  })
  return (
    <>
      <pointLight ref={light} color="#00d9ff" intensity={14} distance={9} decay={2} />
      <group ref={group}>{children}</group>
    </>
  )
}

export default function HeroScene({ quality, intro, scroll, pointer, ...canvasProps }) {
  const budget = budgets[quality] ?? budgets.low
  return (
    <SceneCanvas quality={quality} camera={cameras.hero} bloom={0.35} {...canvasProps}>
      {({ lightweight }) => (
        <>
          <Studio />
          <Rig pointer={pointer} scroll={scroll}>
            <group position={[0, -0.55, -0.6]}>
              <Ring
                radius={2.75}
                tube={0.05}
                tilt={[Math.PI / 2 - 0.3, 0, 0.08]}
                spin={0.06}
                intro={intro}
                segments={budget.segments}
              />
              <Ring
                radius={2.2}
                tube={0.035}
                tilt={[Math.PI / 2 - 0.55, 0.25, -0.3]}
                arc={Math.PI * 1.55}
                spin={-0.11}
                edge={0.8}
                intro={intro}
                delay={0.15}
                segments={budget.segments}
              />
              <Ring
                radius={3.45}
                tube={0.022}
                tilt={[Math.PI / 2 - 0.18, -0.15, 0.22]}
                arc={Math.PI * 1.1}
                spin={0.04}
                edge={0.6}
                intro={intro}
                delay={0.3}
                segments={budget.segments}
              />
            </group>
            {panels.map((panel, index) => (
              <Panel key={panel.key} {...panel} index={index} intro={intro} />
            ))}
            {hero.technologies.map((name, index) => (
              <Token key={name} name={name} index={index} intro={intro} />
            ))}
            <GlassShard
              position={[-1.55, -2.05, 0.6]}
              scale={0.3}
              transmission={budget.transmission && !lightweight}
              speed={0.22}
            />
            <GlassShard
              position={[1.45, 2.55, -0.9]}
              scale={0.22}
              transmission={budget.transmission && !lightweight}
              speed={-0.18}
            />
            <GlassShard
              position={[-3.3, 2.3, -1.4]}
              scale={0.16}
              transmission={false}
              speed={0.3}
            />
            <DataParticles
              count={lightweight ? budgets.low.particles : budget.particles}
              radius={4.2}
              height={7.5}
            />
          </Rig>
        </>
      )}
    </SceneCanvas>
  )
}
