import { useEffect } from 'react'
import { clamp, motion, useSpring } from 'motion/react'
import { animation } from '@/config/animation.config'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { cn } from '@/utils/cn'

export function Magnetic({
  children,
  className,
  strength = animation.hover.magnetic,
  disabled = false,
  ...props
}) {
  const { finePointer, reducedMotion } = useMotionPreferences()
  const active = !disabled && !reducedMotion && finePointer
  const x = useSpring(0, animation.spring)
  const y = useSpring(0, animation.spring)

  useEffect(() => {
    if (!active) {
      x.jump(0)
      y.jump(0)
    }
  }, [x, y, active])

  function move(event) {
    if (!active || event.pointerType === 'touch') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(clamp(-10, 10, (event.clientX - rect.left - rect.width / 2) * strength))
    y.set(clamp(-10, 10, (event.clientY - rect.top - rect.height / 2) * strength))
  }

  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <span
      className={cn('inline-flex', className)}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
      onFocus={reset}
      {...props}
    >
      <motion.span className="inline-flex w-full" style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  )
}
