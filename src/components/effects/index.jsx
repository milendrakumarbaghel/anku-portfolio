import { useInView } from 'motion/react'
import { useRef } from 'react'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { cn } from '@/utils/cn'
import './effects.css'

export function AmbientGlow({ className, ...props }) {
  return <div aria-hidden="true" className={cn('ambient-glow', className)} {...props} />
}

export function GradientOrb({ className, ...props }) {
  return <div aria-hidden="true" className={cn('gradient-orb', className)} {...props} />
}

export function GridBackground({ className, ...props }) {
  return <div aria-hidden="true" className={cn('grid-background', className)} {...props} />
}

export function NoiseTexture({ className, ...props }) {
  return <div aria-hidden="true" className={cn('noise-texture', className)} {...props} />
}

export function Spotlight({ className, ...props }) {
  return <div aria-hidden="true" className={cn('spotlight', className)} {...props} />
}

export function FloatingParticles({ count = 28, className, ...props }) {
  const ref = useRef(null)
  const { reducedMotion } = useMotionPreferences()
  const visible = useInView(ref)
  // Stable positions keep the field still across renders and StrictMode remounts.
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('particle-field', className)}
      data-active={visible && !reducedMotion}
      {...props}
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          style={{
            left: ((i * 67 + 3) % 101) + '%',
            top: ((i * i * 31 + 9) % 103) + '%',
            animationDelay: -(i % 9) + 's',
          }}
        />
      ))}
    </div>
  )
}
