import { lazy } from 'react'
import { LazyScene } from './LazyScene'

const MaterialScene = lazy(() => import('@/scenes/MaterialScene'))

// Development-only material study used by the design-system preview.
export default function MaterialPreview({ material, fallback, className = '' }) {
  return (
    <div className={`size-full ${className}`} aria-hidden="true">
      <LazyScene
        scene={MaterialScene}
        sceneProps={{ material }}
        fallback={fallback}
        className="size-full"
      />
    </div>
  )
}
