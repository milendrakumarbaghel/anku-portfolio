import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { MathUtils } from 'three'
import SceneCanvas from '@/components/three/SceneCanvas'
import { finishes } from '@/config/scene.config'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { RibbonGeometry } from './RibbonGeometry'
import { Studio } from './shared/Studio'

function Sculpture({ material, finePointer }) {
  const mesh = useRef(null)
  const geometry = useMemo(() => new RibbonGeometry(), [])
  useEffect(() => () => geometry.dispose(), [geometry])
  const time = useRef(0)
  const scale = useThree(({ size }) => Math.min(1, size.width / size.height))

  useFrame(({ pointer }, delta) => {
    const step = Math.min(delta, 0.05)
    time.current += step
    const rotation = mesh.current.rotation
    const pitch = 0.25 + Math.sin(time.current * 0.28) * 0.18 - (finePointer ? pointer.y * 0.22 : 0)
    const yaw = -0.22 + Math.sin(time.current * 0.35) * 0.24 + (finePointer ? pointer.x * 0.32 : 0)
    rotation.x = MathUtils.damp(rotation.x, pitch, 5, step)
    rotation.y = MathUtils.damp(rotation.y, yaw, 5, step)
    rotation.z += step * 0.085
  })

  return (
    <mesh ref={mesh} geometry={geometry} scale={scale} rotation={[0.25, -0.22, 0.3]}>
      <meshPhysicalMaterial key={material} {...finishes[material]} />
      {/* The refracting front face samples this reflective inner wall. */}
      {material === 'glass' && (
        <mesh geometry={geometry}>
          <meshStandardMaterial {...finishes.innerWall} />
        </mesh>
      )}
    </mesh>
  )
}

export default function MaterialScene({ material = 'chrome', ...canvasProps }) {
  const { finePointer } = useMotionPreferences()
  return (
    <SceneCanvas {...canvasProps}>
      <Studio />
      <Sculpture material={material} finePointer={finePointer} />
    </SceneCanvas>
  )
}
