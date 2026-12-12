import { motion } from 'motion/react'
import { Magnetic } from '@/components/animations'
import { animation } from '@/config/animation.config'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { cn } from '@/utils/cn'
import './buttons.css'

export function Button({
  variant = 'primary',
  size = 'medium',
  href,
  type = 'button',
  disabled = false,
  className,
  children,
  ...props
}) {
  const { reducedMotion, finePointer } = useMotionPreferences()
  const link = href && !disabled
  const Element = link ? motion.a : motion.button
  const interactive = !disabled && !reducedMotion
  return (
    <Element
      {...props}
      {...(link ? { href } : { type, disabled })}
      className={cn('button label-button', className)}
      data-variant={variant}
      data-size={size}
      whileHover={interactive && finePointer ? { y: -2 } : undefined}
      whileTap={interactive ? { scale: 0.97 } : undefined}
      transition={{ duration: animation.duration.fast, ease: animation.ease }}
    >
      {children}
    </Element>
  )
}

export function MagneticButton({ strength, ...props }) {
  return (
    <Magnetic strength={strength} disabled={props.disabled}>
      <Button {...props} />
    </Magnetic>
  )
}

export function IconButton({ label, variant = 'ghost', className, ...props }) {
  return (
    <Button
      aria-label={label}
      variant={variant}
      className={cn('icon-button', className)}
      {...props}
    />
  )
}
