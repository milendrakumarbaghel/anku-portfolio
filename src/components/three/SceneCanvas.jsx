import { useEffect, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { PerformanceMonitor } from '@react-three/drei'
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import { camera as defaultCamera, dprByQuality } from '@/config/scene.config'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { constrainedDevice } from '@/utils/device'

function SceneLifecycle({ onReady, onFallback }) {
  const canvas = useThree((state) => state.gl.domElement)
  const pointer = useThree((state) => state.pointer)
  const firstFrame = useRef(true)

  useEffect(() => {
    const resetPointer = () => pointer.set(0, 0)
    const lost = (event) => {
      event.preventDefault()
      onFallback?.()
    }
    canvas.addEventListener('webglcontextlost', lost)
    canvas.addEventListener('pointerleave', resetPointer)
    return () => {
      canvas.removeEventListener('webglcontextlost', lost)
      canvas.removeEventListener('pointerleave', resetPointer)
    }
  }, [canvas, pointer, onFallback])

  useFrame(() => {
    if (firstFrame.current) {
      firstFrame.current = false
      onReady?.()
    }
  })
}

// Shared canvas: capped device pixel ratio, render loop gated by visibility, and a restrained
// bloom pass that turns off on constrained devices or when frame rate declines.
// `children` may be a function receiving `{ lightweight }` so scenes can shed detail.
export default function SceneCanvas({
  active,
  children,
  overlay,
  onReady,
  onFallback,
  quality = 'high',
  camera = defaultCamera,
  bloom = 0.1,
  eventSource,
  className,
}) {
  const [declined, setDeclined] = useState(false)
  const compact = useMediaQuery('(max-width: 480px)')
  const limited = constrainedDevice() || declined
  const lightweight = quality === 'low' || limited
  // Keep phone geometry and lighting inexpensive while preserving fine curves on dense panels.
  const density = limited ? 'low' : compact ? 'compact' : quality
  return (
    <div className="relative size-full">
      <Canvas
        className={className}
        camera={camera}
        dpr={dprByQuality[density]}
        frameloop={active ? 'always' : 'never'}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        eventSource={eventSource}
        eventPrefix={eventSource ? 'client' : undefined}
      >
        <SceneLifecycle onReady={onReady} onFallback={onFallback} />
        {typeof children === 'function' ? children({ lightweight }) : children}
        {density !== 'low' && <PerformanceMonitor onDecline={() => setDeclined(true)} />}
        {!lightweight && (
          <EffectComposer multisampling={2}>
            <Bloom intensity={bloom} luminanceThreshold={1} levels={3} mipmapBlur />
            <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
          </EffectComposer>
        )}
      </Canvas>
      {overlay && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {overlay}
        </div>
      )}
    </div>
  )
}
