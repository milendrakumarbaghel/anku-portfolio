import { useMemo } from 'react'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { detectQuality, supportsStudioRendering } from '@/utils/device'

// Resolves the rendering tier shared by every scene: 'static', 'low' or 'high'.
export function useSceneQuality() {
  const { reducedMotion } = useMotionPreferences()
  const narrow = useMediaQuery('(max-width: 767px)')
  return useMemo(() => {
    if (reducedMotion || !supportsStudioRendering()) return 'static'
    return narrow ? 'low' : detectQuality()
  }, [reducedMotion, narrow])
}
