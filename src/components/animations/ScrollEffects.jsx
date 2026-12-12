import { useRef } from 'react'
import { animation } from '@/config/animation.config'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { cn } from '@/utils/cn'
import { gsap, useGSAP } from './gsap'

function useEntrance(ref, { duration, delay, distance, masked = false }) {
  const { reducedMotion } = useMotionPreferences()
  useGSAP(
    () => {
      if (reducedMotion) return
      const target = ref.current
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: target, start: 'top 95%', once: true },
        delay,
        defaults: { duration, ease: animation.gsapEase },
      })
      timeline.from(masked ? target.firstElementChild : target, {
        opacity: 0,
        y: distance,
        clearProps: 'opacity,transform',
      })

      // Tabbing into a section must reveal a focused control immediately.
      const finish = () => timeline.progress(1)
      target.addEventListener('focusin', finish)
      return () => target.removeEventListener('focusin', finish)
    },
    {
      scope: ref,
      dependencies: [reducedMotion, duration, delay, distance, masked],
      revertOnUpdate: true,
    },
  )
}

export function ScrollReveal({
  duration = animation.duration.reveal,
  delay = 0,
  distance = 18,
  ...props
}) {
  const ref = useRef(null)
  useEntrance(ref, { duration, delay, distance })
  return <div {...props} ref={ref} />
}

export function RevealText({
  children,
  className,
  duration = animation.duration.reveal,
  delay = 0,
  ...props
}) {
  const ref = useRef(null)
  useEntrance(ref, { duration, delay, distance: '105%', masked: true })
  return (
    <span
      {...props}
      ref={ref}
      className={cn(
        'inline-block max-w-full overflow-clip pb-[0.16em] -mb-[0.16em] align-bottom',
        className,
      )}
    >
      <span className="block">{children}</span>
    </span>
  )
}

export function Parallax({ strength = animation.parallax, ...props }) {
  const ref = useRef(null)
  const { reducedMotion, finePointer } = useMotionPreferences()
  useGSAP(
    () => {
      if (reducedMotion || !finePointer) return
      gsap.fromTo(
        ref.current,
        { y: strength },
        {
          y: -strength,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    },
    { scope: ref, dependencies: [reducedMotion, finePointer, strength], revertOnUpdate: true },
  )
  return <div {...props} ref={ref} />
}
