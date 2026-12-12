import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { AdditiveBlending, BufferAttribute, BufferGeometry } from 'three'
import { dotTexture } from './textures'

// Sparse particles rising through a cylinder, like data moving through the scene.
export function DataParticles({
  count = 200,
  radius = 4,
  height = 7,
  size = 0.05,
  opacity = 0.65,
  speed = 0.18,
}) {
  const points = useRef(null)
  const { geometry, velocity } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const velocity = new Float32Array(count)
    // Deterministic pseudo-random layout keeps the field stable across remounts.
    let seed = 7
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    for (let index = 0; index < count; index++) {
      const angle = random() * Math.PI * 2
      const distance = radius * Math.sqrt(random())
      positions[index * 3] = Math.cos(angle) * distance
      positions[index * 3 + 1] = (random() - 0.5) * height
      positions[index * 3 + 2] = Math.sin(angle) * distance - 1
      velocity[index] = 0.4 + random() * 0.9
    }
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(positions, 3))
    return { geometry, velocity }
  }, [count, radius, height])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((_, delta) => {
    const step = Math.min(delta, 0.05) * speed
    // Mutate through the scene object rather than the memoized value (React Compiler rule).
    const attribute = points.current.geometry.attributes.position
    const array = attribute.array
    for (let index = 0; index < count; index++) {
      const y = index * 3 + 1
      array[y] += velocity[index] * step
      if (array[y] > height / 2) array[y] = -height / 2
    }
    attribute.needsUpdate = true
    points.current.rotation.y += step * 0.12
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        map={dotTexture()}
        size={size}
        sizeAttenuation
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={AdditiveBlending}
        color="#7eeeff"
        toneMapped={false}
      />
    </points>
  )
}
