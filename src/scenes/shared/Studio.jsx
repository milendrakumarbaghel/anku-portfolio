import { memo } from 'react'
import { Environment, Lightformer } from '@react-three/drei'
import { studio } from '@/config/scene.config'

// Image-based studio lighting rendered once into a small cube map: soft white strips for
// metallic glints and cyan softboxes for the rim light. No external HDR download.
export const Studio = memo(function Studio({ resolution = 128 }) {
  return (
    <>
      <ambientLight {...studio.ambient} />
      <Environment frames={1} resolution={resolution}>
        <color attach="background" args={[studio.obsidian]} />
        {[...studio.metallic, ...studio.cyanRim].map((light) => (
          <Lightformer key={light.position.join(',')} {...light} />
        ))}
      </Environment>
    </>
  )
})
