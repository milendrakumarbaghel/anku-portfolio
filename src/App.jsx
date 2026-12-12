import { lazy, Suspense, useMemo, useState } from 'react'
import { MotionPreferencesProvider } from '@/providers/MotionPreferencesProvider'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import { useAnchorNavigation, useInitialHash } from '@/hooks/useAnchorNavigation'
import { supportsStudioRendering } from '@/utils/device'
import { Preloader } from '@/sections/Preloader/Preloader'
import { Navbar } from '@/sections/Navbar/Navbar'
import { Hero } from '@/sections/Hero/Hero'
import { loadHeroScene } from '@/scenes/hero/load'
import { About } from '@/sections/About/About'
import { Achievements } from '@/sections/Achievements/Achievements'
import { Skills } from '@/sections/Skills/Skills'
import { Experience } from '@/sections/Experience/Experience'
import { Projects } from '@/sections/Projects/Projects'
import { Architecture } from '@/sections/Architecture/Architecture'
import { Education } from '@/sections/Education/Education'
import { Contact } from '@/sections/Contact/Contact'
import { Footer } from '@/sections/Footer/Footer'

// Development-only showcase, excluded from production builds: open /?design-system
const DesignSystemPreview = import.meta.env.DEV
  ? lazy(() => import('@/dev/DesignSystemPreview'))
  : null

const INTRO_KEY = 'ar:intro-played'

function shouldPlayIntro(reducedMotion) {
  if (reducedMotion || window.location.hash) return false
  try {
    return !sessionStorage.getItem(INTRO_KEY)
  } catch {
    return true
  }
}

function waitForHeroPortrait() {
  return new Promise((resolve) => {
    const image = document.querySelector('.hero-portrait img')
    if (!image || image.complete) return resolve()
    image.addEventListener('load', resolve, { once: true })
    image.addEventListener('error', resolve, { once: true })
  })
}

function Portfolio() {
  const { reducedMotion } = useMotionPreferences()
  const [playIntro] = useState(() => shouldPlayIntro(reducedMotion))
  const [introReady, setIntroReady] = useState(!playIntro)
  useAnchorNavigation(reducedMotion)
  useInitialHash()

  const tasks = useMemo(() => {
    const list = [
      { id: 'fonts', run: () => document.fonts?.ready },
      { id: 'portrait', run: waitForHeroPortrait },
    ]
    if (supportsStudioRendering()) list.push({ id: 'scene', run: loadHeroScene })
    return list
  }, [])

  function completeIntro() {
    try {
      sessionStorage.setItem(INTRO_KEY, '1')
    } catch {
      // Storage can be unavailable in private modes; the intro simply plays again next time.
    }
    setIntroReady(true)
  }

  return (
    <>
      <span id="top" tabIndex={-1} className="sr-only">
        Top of page
      </span>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {playIntro && <Preloader tasks={tasks} onComplete={completeIntro} />}
      <Navbar visible={introReady} />
      <main id="main" data-page-shell inert={!introReady}>
        <Hero introReady={introReady} />
        <About />
        <Achievements />
        <Skills />
        <Experience />
        <Projects />
        <Architecture />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  if (DesignSystemPreview && new URLSearchParams(window.location.search).has('design-system')) {
    return (
      <Suspense fallback={null}>
        <DesignSystemPreview />
      </Suspense>
    )
  }
  return (
    <MotionPreferencesProvider>
      <Portfolio />
    </MotionPreferencesProvider>
  )
}
