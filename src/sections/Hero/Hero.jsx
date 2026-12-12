import { lazy, useEffect, useRef, useState } from 'react'
import { motion, useSpring } from 'motion/react'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { gsap, useGSAP } from '@/components/animations/gsap'
import { MagneticButton } from '@/components/ui'
import { TechIcon } from '@/components/ui/TechIcon'
import { GridBackground, NoiseTexture } from '@/components/effects'
import { LazyScene } from '@/components/three/LazyScene'
import { animation } from '@/config/animation.config'
import { contact } from '@/data/contact'
import { hero, portraits, profile } from '@/data/profile'
import { techLabels } from '@/data/technologies'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import portrait560 from '@/assets/images/ankita-hero-cutout-560.webp'
import portrait360 from '@/assets/images/ankita-hero-cutout-360.webp'
import { loadHeroScene } from '@/scenes/hero/load'
import './hero.css'

const HeroScene = lazy(loadHeroScene)

// Static equivalents of the 3D technology tokens, shown before the scene renders and in fallback.
function StaticTechnology() {
  return (
    <div className="hero-static" aria-hidden="true">
      <div className="hero-static-ring" />
      <div className="hero-static-ring hero-static-ring--inner" />
      {hero.technologies.map((name) => (
        <span key={name} className="hero-tile" data-tech={name} data-hero="tile">
          <TechIcon name={name} size={26} />
          <span>{techLabels[name]}</span>
        </span>
      ))}
    </div>
  )
}

function Orbit({ part }) {
  // One ellipse split into the arc behind the portrait and the arc passing in front of it.
  const d = part === 'back' ? 'M 20 120 A 280 70 0 0 1 580 120' : 'M 580 120 A 280 70 0 0 1 20 120'
  return (
    <svg
      className={`hero-orbit hero-orbit--${part}`}
      viewBox="0 0 600 240"
      aria-hidden="true"
      data-hero="orbit"
    >
      <defs>
        <linearGradient id={`orbit-${part}`} x1="0" x2="1">
          <stop offset="0" stopColor="#00d9ff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#00d9ff" stopOpacity={part === 'front' ? 0.95 : 0.45} />
          <stop offset="1" stopColor="#00d9ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={d}
        fill="none"
        stroke={`url(#orbit-${part})`}
        strokeWidth={part === 'front' ? 2.2 : 1.4}
      />
      {part === 'front' && (
        <path
          className="hero-orbit-pulse"
          d={d}
          fill="none"
          stroke="#bdfaff"
          strokeWidth="2.6"
          pathLength="1"
        />
      )}
    </svg>
  )
}

export function Hero({ introReady }) {
  const root = useRef(null)
  const timeline = useRef(null)
  const played = useRef(false)
  const [sceneMount, setSceneMount] = useState(false)
  const intro = useRef({ rings: 0, tokens: 0 })
  const scroll = useRef({ progress: 0 })
  const pointer = useRef({ x: 0, y: 0 })
  const { reducedMotion, finePointer } = useMotionPreferences()
  const parallaxX = useSpring(0, animation.spring)
  const parallaxY = useSpring(0, animation.spring)

  // Entrance choreography. Built paused, played when the preloader hands over.
  useGSAP(
    () => {
      if (reducedMotion) {
        intro.current.rings = 1
        intro.current.tokens = 1
        return
      }
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out', duration: 0.7 },
      })
      tl.from('[data-hero="bg"]', { opacity: 0, duration: 0.9 }, 0)
        .from('[data-hero="eyebrow"]', { opacity: 0, x: -18, duration: 0.5 }, 0.08)
        .from(
          '[data-hero="name"]',
          { yPercent: 115, duration: 0.85, stagger: 0.08, ease: 'power4.out' },
          0.14,
        )
        .from('[data-hero="title"]', { opacity: 0, y: 16, stagger: 0.07 }, 0.35)
        .from(
          '[data-hero="portrait"]',
          {
            clipPath: 'inset(100% 0% 0% 0%)',
            y: 40,
            duration: 1.0,
            ease: 'power4.out',
            clearProps: 'clipPath',
          },
          0.22,
        )
        .from(
          '[data-hero="orbit"]',
          { opacity: 0, scale: 0.86, duration: 0.9, stagger: 0.08 },
          0.45,
        )
        .to(intro.current, { rings: 1, duration: 1.2 }, 0.4)
        .to(intro.current, { tokens: 1, duration: 1.0, ease: 'power2.out' }, 0.52)
        .from('[data-hero="tile"]', { opacity: 0, scale: 0.6, stagger: 0.06, duration: 0.55 }, 0.52)
        .from('[data-hero="copy"]', { opacity: 0, y: 14, stagger: 0.07 }, 0.55)
        .from('[data-hero="cta"]', { opacity: 0, y: 12, stagger: 0.07, duration: 0.55 }, 0.68)
        .from('[data-hero="scroll"]', { opacity: 0, y: -8, duration: 0.5 }, 0.95)
        .call(() => setSceneMount(true), null, 0.85)
      timeline.current = tl
      if (played.current) tl.progress(1)
      return () => {
        timeline.current = null
      }
    },
    { scope: root, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  useEffect(() => {
    if (!introReady) return
    played.current = true
    timeline.current?.play()
  }, [introReady])

  // Scroll-out: GSAP owns the outer wrappers; the scene reads progress for its camera.
  useGSAP(
    () => {
      if (reducedMotion) return
      gsap
        .timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
            onUpdate: (self) => (scroll.current.progress = self.progress),
          },
        })
        .to('[data-hero-exit="copy"]', { yPercent: -14, opacity: 0.1, ease: 'none' }, 0)
        .to(
          '[data-hero-exit="stage"]',
          { yPercent: 8, scale: 0.94, opacity: 0.35, ease: 'none' },
          0,
        )
    },
    { scope: root, dependencies: [reducedMotion], revertOnUpdate: true },
  )

  // Pointer input for the camera, the portrait parallax and the background light.
  useEffect(() => {
    const section = root.current
    if (!finePointer || reducedMotion) {
      pointer.current = { x: 0, y: 0 }
      parallaxX.set(0)
      parallaxY.set(0)
      return
    }
    function move(event) {
      const rect = section.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
      pointer.current = { x, y }
      parallaxX.set(x * -10)
      parallaxY.set(y * 6)
      section.style.setProperty('--hx', `${event.clientX - rect.left}px`)
      section.style.setProperty('--hy', `${event.clientY - rect.top}px`)
    }
    function leave() {
      pointer.current = { x: 0, y: 0 }
      parallaxX.set(0)
      parallaxY.set(0)
    }
    section.addEventListener('pointermove', move)
    section.addEventListener('pointerleave', leave)
    return () => {
      section.removeEventListener('pointermove', move)
      section.removeEventListener('pointerleave', leave)
    }
  }, [finePointer, reducedMotion, parallaxX, parallaxY])

  const secondary = contact.resume ? (
    <MagneticButton variant="secondary" href={contact.resume.href} download>
      <Download size={18} aria-hidden="true" />
      Download Résumé
    </MagneticButton>
  ) : (
    <MagneticButton variant="secondary" href={hero.fallbackAction.href}>
      {hero.fallbackAction.label}
      <ArrowRight size={18} aria-hidden="true" />
    </MagneticButton>
  )

  return (
    <section id="home" ref={root} className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" data-hero="bg" aria-hidden="true">
        <GridBackground className="hero-grid" />
        <div className="hero-light" />
        <NoiseTexture />
      </div>

      <div className="hero-inner container-shell max-w-page">
        <div className="hero-copy" data-hero-exit="copy">
          <p className="hero-eyebrow technical" data-hero="eyebrow">
            <span aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="hero-name">
            <span className="hero-mask">
              <span data-hero="name">{profile.firstName}</span>
            </span>{' '}
            <span className="hero-mask">
              <span data-hero="name" className="gradient-text">
                {profile.lastName}.
              </span>
            </span>
          </h1>
          <p className="hero-role" data-hero="title">
            {profile.role}
          </p>
          <ul className="hero-stack" aria-label="Specialization" data-hero="title">
            {profile.specialization.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="hero-headline" data-hero="copy">
            {hero.headline}
          </p>
          <p className="hero-description" data-hero="copy">
            {hero.description}
          </p>
          <div className="hero-actions">
            <span data-hero="cta">
              <MagneticButton href={hero.primaryAction.href}>
                {hero.primaryAction.label}
                <ArrowRight size={18} aria-hidden="true" />
              </MagneticButton>
            </span>
            <span data-hero="cta">{secondary}</span>
          </div>
        </div>

        <div className="hero-stage" data-hero-exit="stage">
          <div className="hero-halo" aria-hidden="true" />
          <LazyScene
            className="hero-scene"
            scene={HeroScene}
            sceneProps={{ intro, scroll, pointer }}
            fallback={<StaticTechnology />}
            mountMargin="0px"
            mount={introReady && sceneMount}
          />
          <Orbit part="back" />
          <motion.div className="hero-portrait-layer" style={{ x: parallaxX, y: parallaxY }}>
            <div className="hero-portrait" data-hero="portrait">
              <div className="hero-arch" aria-hidden="true" />
              <img
                src={portrait560}
                srcSet={`${portrait360} 360w, ${portrait560} 560w`}
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 60vw, 82vw"
                width={portraits.hero.width}
                height={portraits.hero.height}
                alt={portraits.hero.alt}
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </motion.div>
          <Orbit part="front" />
          <div className="hero-platform" aria-hidden="true" />
        </div>
      </div>

      <a href="#about" className="hero-scroll technical" data-hero="scroll">
        <span>Scroll</span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  )
}
