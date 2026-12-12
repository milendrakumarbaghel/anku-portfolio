import { useRef } from 'react'
import { animation } from '@/config/animation.config'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { cn } from '@/utils/cn'
import { gsap, useGSAP } from './gsap'

const number = new Intl.NumberFormat('en-US')

export function AnimatedCounter({
  value,
  prefix = '',
  suffix = '',
  duration = animation.duration.counter,
  className,
  ...props
}) {
  const { reducedMotion } = useMotionPreferences()
  const ref = useRef(null)
  const final = number.format(value)

  useGSAP(
    () => {
      const target = ref.current
      if (reducedMotion) {
        target.textContent = final
        return
      }
      const counter = { value: 0 }
      target.textContent = '0'
      gsap.to(counter, {
        value,
        duration,
        ease: animation.gsapEase,
        scrollTrigger: { trigger: target, start: 'top 98%', once: true },
        onUpdate: () => {
          target.textContent = number.format(Math.round(counter.value))
        },
        onComplete: () => {
          target.textContent = final
        },
      })
    },
    { scope: ref, dependencies: [reducedMotion, value, duration, final], revertOnUpdate: true },
  )

  return (
    <span
      className={cn('relative inline-block whitespace-nowrap tabular-nums', className)}
      {...props}
    >
      <span className="opacity-0">
        {prefix}
        {final}
        {suffix}
      </span>
      <span aria-hidden="true" className="counter-face absolute inset-0">
        {prefix}
        <span ref={ref}>{final}</span>
        {suffix}
      </span>
    </span>
  )
}
