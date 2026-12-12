import { motion, useSpring } from 'motion/react'
import { Spotlight } from '@/components/effects'
import { animation } from '@/config/animation.config'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { cn } from '@/utils/cn'
import '@/styles/animations.css'
import './cards.css'

export function GlassCard({ as: Element = 'div', className, ...props }) {
  return <Element className={cn('glass-card', className)} {...props} />
}

export function GlowCard({ className, ...props }) {
  return <GlassCard className={cn('glow-card', className)} {...props} />
}

export function SpotlightCard({ children, className, onPointerMove, ...props }) {
  const { reducedMotion, finePointer } = useMotionPreferences()
  function track(event) {
    if (finePointer && !reducedMotion) {
      const node = event.currentTarget
      const rect = node.getBoundingClientRect()
      node.style.setProperty('--spot-x', event.clientX - rect.left + 'px')
      node.style.setProperty('--spot-y', event.clientY - rect.top + 'px')
    }
    onPointerMove?.(event)
  }
  return (
    <GlassCard className={cn('isolate overflow-clip', className)} onPointerMove={track} {...props}>
      <Spotlight className="-z-10" />
      {children}
    </GlassCard>
  )
}

export function TiltCard({ strength = animation.hover.tilt, children, className, ...props }) {
  const { reducedMotion, finePointer } = useMotionPreferences()
  const x = useSpring(0, animation.spring)
  const y = useSpring(0, animation.spring)
  const enabled = finePointer && !reducedMotion

  function tilt(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((0.5 - (event.clientY - rect.top) / rect.height) * strength * 2)
    y.set(((event.clientX - rect.left) / rect.width - 0.5) * strength * 2)
  }
  function reset() {
    x.set(0)
    y.set(0)
  }
  return (
    <div
      className="perspective-normal"
      onPointerMove={enabled ? tilt : undefined}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <GlassCard
        as={motion.div}
        style={enabled ? { rotateX: x, rotateY: y } : undefined}
        className={cn('h-full', className)}
        {...props}
      >
        {children}
      </GlassCard>
    </div>
  )
}

// Glass card with a pointer spotlight, a hover/focus border sweep and optional subtle tilt.
// Motion owns the tilt transform; scroll entrances belong on an outer wrapper.
export function InteractiveCard({
  as = 'div',
  tilt = true,
  strength = 4,
  className,
  children,
  ...props
}) {
  const { reducedMotion, finePointer } = useMotionPreferences()
  const enabled = finePointer && !reducedMotion
  const rotateX = useSpring(0, animation.spring)
  const rotateY = useSpring(0, animation.spring)
  const Element = motionElements[as] ?? motion.div

  function move(event) {
    if (!enabled) return
    const node = event.currentTarget
    const rect = node.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height
    node.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    node.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
    if (tilt) {
      rotateX.set((0.5 - py) * strength * 2)
      rotateY.set((px - 0.5) * strength * 2)
    }
  }
  function reset() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div className="h-full perspective-[1200px]">
      <Element
        className={cn('glass-card interactive-card h-full', className)}
        style={tilt && enabled ? { rotateX, rotateY } : undefined}
        onPointerMove={move}
        onPointerLeave={reset}
        {...props}
      >
        <span className="interactive-card-border" aria-hidden="true" />
        <Spotlight />
        <div className="relative">{children}</div>
      </Element>
    </div>
  )
}

const motionElements = { div: motion.div, article: motion.article, li: motion.li }
