import { useRef } from 'react'
import { useInView } from 'motion/react'
import { animation } from '@/config/animation.config'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { cn } from '@/utils/cn'
import '@/styles/animations.css'

function Decoration({ className, duration, style, ...props }) {
  const ref = useRef(null)
  const inView = useInView(ref)
  const { reducedMotion } = useMotionPreferences()

  return (
    <div
      ref={ref}
      className={className}
      data-running={inView && !reducedMotion}
      style={{ '--effect-duration': `${duration}s`, ...style }}
      {...props}
    />
  )
}

export function AnimatedBorder({ className, duration = 4, ...props }) {
  return (
    <Decoration
      className={cn('animated-border relative rounded-2xl', className)}
      duration={duration}
      {...props}
    />
  )
}

export function AnimatedBeam({ className, duration = 2.4, ...props }) {
  return (
    <Decoration
      aria-hidden="true"
      className={cn('animated-beam relative h-px overflow-hidden bg-accent/20', className)}
      duration={duration}
      {...props}
    />
  )
}

export function FloatingElement({
  className,
  amplitude = 6,
  duration = animation.duration.float,
  style,
  ...props
}) {
  return (
    <Decoration
      className={cn('floating-element', className)}
      duration={duration}
      style={{ '--float-height': `${amplitude}px`, ...style }}
      {...props}
    />
  )
}
