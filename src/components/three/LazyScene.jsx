import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from 'react'
import { useSceneQuality } from '@/hooks/useSceneQuality'

class SceneBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    this.props.onError(error)
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

// Hosts a lazily imported scene. The static fallback stays visible until the first frame renders
// and returns after import failures, render errors or WebGL context loss. Rendering runs only
// while the host is on screen and the tab is visible.
export function LazyScene({
  scene: Scene,
  fallback,
  className,
  sceneProps,
  mountMargin = '300px',
  mount = true,
  onStateChange,
}) {
  const host = useRef(null)
  const quality = useSceneQuality()
  const [state, setState] = useState('idle')
  const [active, setActive] = useState(false)
  const notify = useEffectEvent((next) => onStateChange?.(next))

  const unavailable = useCallback(() => setState('unavailable'), [])
  const ready = useCallback(
    () => setState((current) => (current === 'starting' ? 'ready' : current)),
    [],
  )

  useEffect(() => {
    notify(quality === 'static' ? 'static' : state)
  }, [state, quality])

  useEffect(() => {
    if (quality === 'static' || !mount) return
    const node = host.current
    let onScreen = false
    const sync = () => setActive(onScreen && !document.hidden)
    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setState((current) => (current === 'idle' ? 'starting' : current))
      },
      { rootMargin: mountMargin },
    )
    const visible = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      sync()
    })
    near.observe(node)
    visible.observe(node)
    document.addEventListener('visibilitychange', sync)
    return () => {
      near.disconnect()
      visible.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [quality, mountMargin, mount])

  const live = mount && quality !== 'static' && (state === 'starting' || state === 'ready')

  return (
    <div
      ref={host}
      data-scene-state={quality === 'static' ? 'static' : state}
      className={className}
    >
      {(!live || state !== 'ready') && fallback}
      {live && (
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${state === 'ready' ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden="true"
        >
          <SceneBoundary onError={unavailable}>
            <Suspense fallback={null}>
              <Scene
                {...sceneProps}
                quality={quality}
                active={active}
                onReady={ready}
                onFallback={unavailable}
              />
            </Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  )
}
