import { useRef } from 'react'
import { motion, useSpring } from 'motion/react'
import { MapPin } from 'lucide-react'
import { gsap, useGSAP } from '@/components/animations/gsap'
import { ScrollReveal, StaggerContainer, StaggerItem } from '@/components/animations'
import { SectionHeader } from '@/components/common/SectionHeader'
import { GridBackground } from '@/components/effects'
import { animation } from '@/config/animation.config'
import { about } from '@/data/about'
import { portraits, profile } from '@/data/profile'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import aboutPortrait from '@/assets/images/ankita-about.webp'
import './about.css'

function Portrait() {
  const frame = useRef(null)
  const { reducedMotion, finePointer } = useMotionPreferences()
  const x = useSpring(0, animation.spring)
  const y = useSpring(0, animation.spring)

  // GSAP owns the scroll-triggered mask and frame drawing on the outer layers.
  useGSAP(
    () => {
      if (reducedMotion) return
      gsap
        .timeline({ scrollTrigger: { trigger: frame.current, start: 'top 80%', once: true } })
        .from('.about-photo', {
          clipPath: 'inset(100% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power4.out',
          clearProps: 'clipPath',
        })
        .from(
          '.about-photo img',
          { scale: 1.18, duration: 1.6, ease: 'power3.out', clearProps: 'scale' },
          0,
        )
        .fromTo(
          '.about-frame path',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', stagger: 0.1 },
          0.35,
        )
        .from('.about-badge', { opacity: 0, y: 16, duration: 0.55 }, 0.45)
    },
    { scope: frame, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  // Motion owns the pointer parallax on the inner layer.
  function move(event) {
    if (!finePointer || reducedMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 12)
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 12)
  }
  function reset() {
    x.set(0)
    y.set(0)
  }

  return (
    <figure ref={frame} className="about-figure" onPointerMove={move} onPointerLeave={reset}>
      <div className="about-glow" aria-hidden="true" />
      <svg
        className="about-frame"
        viewBox="0 0 100 125"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 18 V0 H18" pathLength="1" />
        <path d="M82 0 H100 V18" pathLength="1" />
        <path d="M100 107 V125 H82" pathLength="1" />
        <path d="M18 125 H0 V107" pathLength="1" />
      </svg>
      <motion.div className="about-photo" style={{ x, y }}>
        <img
          src={aboutPortrait}
          width={portraits.about.width}
          height={portraits.about.height}
          alt={portraits.about.alt}
          loading="lazy"
          decoding="async"
        />
      </motion.div>
      <figcaption className="about-badge">
        <MapPin size={16} aria-hidden="true" className="text-accent" />
        {profile.location}
      </figcaption>
    </figure>
  )
}

export function About() {
  return (
    <section id="about" className="about relative isolate py-section" aria-labelledby="about-title">
      <GridBackground className="about-grid" />
      <div className="container-shell max-w-page">
        <div className="about-layout">
          <Portrait />
          <div className="about-copy">
            <SectionHeader
              index="01"
              eyebrow={about.eyebrow}
              title={about.title}
              id="about-title"
            />
            <ScrollReveal delay={0.05}>
              <p className="about-subtitle">{about.subtitle}</p>
            </ScrollReveal>
            <StaggerContainer className="mt-6 grid gap-4">
              {about.paragraphs.map((paragraph) => (
                <StaggerItem key={paragraph.slice(0, 24)}>
                  <p className="text-secondary">{paragraph}</p>
                </StaggerItem>
              ))}
            </StaggerContainer>
            <ScrollReveal>
              <dl className="about-facts">
                {about.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="technical text-muted">{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
