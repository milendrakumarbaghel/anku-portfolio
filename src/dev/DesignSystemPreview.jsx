import { useRef, useState } from 'react'
import { ArrowDown, Braces, ChevronDown, LayoutGrid } from 'lucide-react'
import { MotionPreferencesProvider } from '@/providers/MotionPreferencesProvider'
import MaterialPreview from '@/components/three/MaterialPreview'
import { Container, SectionBackground } from '@/components/layout'
import { Button, MagneticButton, GradientText } from '@/components/ui'
import { FadeIn } from '@/components/animations'
import { AmbientGlow, FloatingParticles, GridBackground, NoiseTexture } from '@/components/effects'
import { PalettePreview, TokenDialog } from './Tokens'
import { ComponentsPreview, MotionPreview, PortraitPreview, TypePreview } from './Specimens'
import chrome from './materials/chrome.webp'
import glass from './materials/glass.webp'
import brushed from './materials/brushed.webp'
import './preview.css'

const sections = ['Color palette', 'Typography', 'Components', 'Motion', 'Portraits']
const materials = { Chrome: chrome, Glass: glass, Brushed: brushed }

function PreviewHeader() {
  const menu = useRef(null)
  function dismiss(event) {
    if (event.key === 'Escape') {
      menu.current.open = false
      menu.current.querySelector('summary').focus()
    }
  }
  return (
    <header className="preview-header">
      <Container className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="ar-mark" />
          <span className="font-display text-lg font-semibold tracking-tight max-sm:hidden">
            Ankita Rajpoot
          </span>
        </div>
        <div className="flex items-center gap-3 sm:gap-6">
          <details
            ref={menu}
            className="relative"
            onKeyDown={dismiss}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget))
                event.currentTarget.open = false
            }}
          >
            <summary className="section-menu">
              <LayoutGrid size={16} aria-hidden="true" />
              Sections <ChevronDown size={15} aria-hidden="true" />
            </summary>
            <div className="absolute top-full right-0 z-20 mt-2 w-48 rounded-card border border-line bg-surface p-2 shadow-glass">
              {sections.map((label) => (
                <a
                  key={label}
                  onClick={() => {
                    menu.current.open = false
                  }}
                  className="block rounded-control p-3 text-body-sm hover:bg-elevated hover:text-accent"
                  href={'#' + label.split(' ')[0].toLowerCase()}
                >
                  {label}
                </a>
              ))}
            </div>
          </details>
        </div>
      </Container>
    </header>
  )
}

function MaterialStage() {
  const [finish, setFinish] = useState('Chrome')
  const material = finish.toLowerCase()
  return (
    <div className="material-stage">
      <div className="material-art">
        <div className="orbital-path" aria-hidden="true" />
        <FloatingParticles count={40} />
        <MaterialPreview
          material={material}
          className="material-object"
          fallback={
            <img
              src={materials[finish]}
              alt=""
              className="size-full object-contain"
              width="850"
              height="850"
            />
          }
        />
      </div>
      <div className="material-options" role="group" aria-label="Material">
        {Object.keys(materials).map((name) => (
          <button
            type="button"
            key={name}
            data-material={name.toLowerCase()}
            aria-pressed={finish === name}
            onClick={() => setFinish(name)}
          >
            <span aria-hidden="true" />
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}

function PreviewIntro({ onTokens }) {
  return (
    <div className="intro relative isolate">
      <SectionBackground>
        <AmbientGlow className="stage-light" />
        <GridBackground className="stage-grid" />
        <NoiseTexture />
      </SectionBackground>
      <Container className="intro-layout">
        <FadeIn className="intro-copy">
          <p className="technical mb-5 flex items-center gap-3 text-accent">
            <span className="h-px w-8 bg-accent" />
            Design System
          </p>
          <h1 className="display-xl">
            Midnight
            <br />
            <GradientText>Obsidian</GradientText>
          </h1>
          <p className="body-lg mt-5 max-w-[28rem] text-balance text-secondary">
            Color, typography, components, and motion for Ankita Rajpoot’s developer portfolio.
          </p>
          <div className="cluster mt-8 gap-3">
            <MagneticButton href="#components">
              Explore components <ArrowDown size={18} aria-hidden="true" />
            </MagneticButton>
            <Button variant="secondary" onClick={onTokens}>
              <Braces size={18} aria-hidden="true" />
              View tokens
            </Button>
          </div>
        </FadeIn>
        <MaterialStage />
      </Container>
    </div>
  )
}

function Showcase() {
  const modal = useRef(null)
  return (
    <>
      <a className="skip" href="#color">
        Skip to color palette
      </a>
      <PreviewHeader />
      <main>
        <PreviewIntro onTokens={() => modal.current.showModal()} />
        <PalettePreview />
        <TypePreview />
        <ComponentsPreview />
        <MotionPreview />
        <PortraitPreview />
      </main>
      <TokenDialog ref={modal} />
    </>
  )
}

export default function DesignSystemPreview() {
  return (
    <MotionPreferencesProvider>
      <Showcase />
    </MotionPreferencesProvider>
  )
}
