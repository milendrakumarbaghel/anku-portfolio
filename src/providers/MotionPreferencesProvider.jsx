import { useEffect, useLayoutEffect, useMemo } from 'react'
import { MotionConfig } from 'motion/react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap, ScrollTrigger } from '@/components/animations/gsap'
import { MotionPreferencesContext } from '@/hooks/useMotionPreferences'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { setLenis } from '@/utils/scroll'

function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return

    // Same-page anchors are handled by useAnchorNavigation, which applies the header offset
    // and moves focus. GSAP's ticker is the single frame driver for Lenis and ScrollTrigger.
    const lenis = new Lenis({
      autoRaf: false,
      syncTouch: false,
      allowNestedScroll: true,
    })
    const tick = (seconds) => lenis.raf(seconds * 1000)
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    setLenis(lenis)
    return () => {
      setLenis(null)
      gsap.ticker.remove(tick)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
    }
  }, [enabled])
}

export function MotionPreferencesProvider({ children }) {
  const systemReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)')
  const reducedMotion = systemReducedMotion
  const preferences = useMemo(
    () => ({
      reducedMotion,
      systemReducedMotion,
      finePointer,
    }),
    [reducedMotion, systemReducedMotion, finePointer],
  )

  useSmoothScroll(finePointer && !reducedMotion)

  useLayoutEffect(() => {
    const root = document.documentElement
    root.dataset.motion = reducedMotion ? 'reduced' : 'full'
    return () => {
      delete root.dataset.motion
    }
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion) return
    let active = true
    document.fonts.ready.then(() => {
      if (active) ScrollTrigger.refresh()
    })
    return () => {
      active = false
    }
  }, [reducedMotion])

  return (
    <MotionPreferencesContext.Provider value={preferences}>
      <MotionConfig
        reducedMotion={reducedMotion ? 'always' : 'never'}
        skipAnimations={reducedMotion}
      >
        {children}
      </MotionConfig>
    </MotionPreferencesContext.Provider>
  )
}
