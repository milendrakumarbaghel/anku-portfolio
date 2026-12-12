import { motion, stagger } from 'motion/react'
import { animation } from '@/config/animation.config'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'

const entrance = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: animation.duration.base, ease: animation.ease },
  },
}

export function FadeIn({ delay = 0, duration = animation.duration.base, ...props }) {
  const { reducedMotion } = useMotionPreferences()
  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration, delay, ease: animation.ease }}
      {...props}
    />
  )
}

export function StaggerContainer({ interval = animation.stagger, ...props }) {
  const { reducedMotion } = useMotionPreferences()
  return (
    <motion.div
      initial={reducedMotion ? false : 'hidden'}
      animate={reducedMotion ? 'visible' : undefined}
      whileInView="visible"
      viewport={{ once: true }}
      variants={{ visible: { transition: { delayChildren: stagger(interval) } } }}
      {...props}
    />
  )
}

export function StaggerItem(props) {
  return <motion.div variants={entrance} {...props} />
}

export function AnimatedText({ children, interval = animation.stagger, ...props }) {
  const { reducedMotion } = useMotionPreferences()
  if (reducedMotion || typeof children !== 'string') return <span {...props}>{children}</span>

  return (
    <span {...props}>
      <span className="sr-only">{children}</span>
      <motion.span
        aria-hidden="true"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{ visible: { transition: { delayChildren: stagger(interval) } } }}
      >
        {children.split(/(\s+)/).map((word, index) =>
          /\s/.test(word) ? (
            word
          ) : (
            <motion.span key={index} className="inline-block" variants={entrance}>
              {word}
            </motion.span>
          ),
        )}
      </motion.span>
    </span>
  )
}
