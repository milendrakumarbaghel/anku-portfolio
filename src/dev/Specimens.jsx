import { useState } from 'react'
import {
  ArrowUpRight,
  AudioLines,
  Box,
  Check,
  CircleDashed,
  CodeXml,
  Database,
  Image,
  Layers,
  MousePointer2,
  RotateCcw,
  Sparkles,
  Star,
  Type,
} from 'lucide-react'
import { ResponsiveGrid, Section } from '@/components/layout'
import {
  AnimatedText,
  AnimatedCounter,
  Badge,
  Button,
  Divider,
  GlassCard,
  GlowCard,
  IconButton,
  LoadingSpinner,
  MagneticButton,
  SectionHeading,
  Skeleton,
  SpotlightCard,
  TechBadge,
  TiltCard,
  Tooltip,
} from '@/components/ui'
import {
  AnimatedBeam,
  AnimatedBorder,
  FloatingElement,
  Parallax,
  RevealText,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '@/components/animations'
import { GradientOrb, GridBackground } from '@/components/effects'
import { typography } from '@/config/theme.config'
import { useMotionPreferences } from '@/hooks/useMotionPreferences'
import hero from '@/assets/images/ankita-hero.webp'
import about from '@/assets/images/ankita-about.webp'
import profile from '@/assets/images/ankita-profile.webp'

const typeClasses = {
  'display-xl': 'display-xl',
  'display-lg': 'display-lg',
  h1: 'font-display text-h1',
  h2: 'font-display text-h2',
  h3: 'font-display text-h3',
  h4: 'font-display text-h4',
  h5: 'font-display text-h5',
  h6: 'font-display text-h6',
  'body-lg': 'body-lg',
  body: 'text-body',
  'body-sm': 'body-sm',
  caption: 'caption',
  button: 'label-button',
  technical: 'technical',
}
const typeSamples = ['Obsidian', 'Design for every screen.', 'GET /api/v1/users']

function TypeRow({ font, index }) {
  const [style, setStyle] = useState(font.styles[0])
  return (
    <div className="type-row">
      <div>
        <h3 className="text-h5">{font.name}</h3>
        <p className="body-sm mt-1 text-muted">{font.role}</p>
      </div>
      <div className="type-sample">
        <span className={typeClasses[style]}>{typeSamples[index]}</span>
      </div>
      {font.styles.length > 1 ? (
        <select
          aria-label={font.name + ' style'}
          value={style}
          onChange={(event) => setStyle(event.target.value)}
          className="type-choice"
        >
          {font.styles.map((value) => (
            <option key={value} value={value}>
              {value.replace('-', ' ')}
            </option>
          ))}
        </select>
      ) : (
        <span className="technical text-muted">Technical</span>
      )}
    </div>
  )
}

export function TypePreview() {
  return (
    <Section id="typography" tabIndex={-1} className="preview-section">
      <SectionHeading icon={Type} className="mb-5">
        Typography
      </SectionHeading>
      {typography.map((font, index) => (
        <TypeRow key={font.name} font={font} index={index} />
      ))}
    </Section>
  )
}

const variants = ['primary', 'secondary', 'outline', 'ghost']

function ButtonDemo() {
  const [variant, setVariant] = useState('primary')
  const [saved, setSaved] = useState(false)
  return (
    <>
      <div className="cluster gap-3">
        {variants.map((name) => (
          <Button
            key={name}
            variant={name}
            className="capitalize"
            aria-pressed={variant === name}
            onClick={() => setVariant(name)}
          >
            {name}
            {name === 'primary' && <ArrowUpRight size={17} />}
          </Button>
        ))}
        <Tooltip content={saved ? 'Remove favorite' : 'Favorite'}>
          <IconButton
            variant="secondary"
            label="Favorite"
            aria-pressed={saved}
            onClick={() => setSaved(!saved)}
          >
            <Star size={18} className={saved ? 'fill-accent text-accent' : ''} />
          </IconButton>
        </Tooltip>
        <Button disabled>Disabled</Button>
      </div>
      <code aria-live="polite" className="mt-4 block text-caption text-muted">
        {'<Button variant="' + variant + '" />'}
      </code>
    </>
  )
}

function LoadingDemo() {
  const [loading, setLoading] = useState(true)
  return (
    <div className="between mt-8 rounded-card border border-line bg-background-secondary p-5">
      <div className="cluster flex-1">
        {loading ? (
          <>
            <LoadingSpinner />
            <div className="grid w-40 max-w-full gap-2">
              <Skeleton />
              <Skeleton className="w-2/3" />
            </div>
          </>
        ) : (
          <Badge variant="success">
            <Check size={15} />
            Ready
          </Badge>
        )}
      </div>
      <Button size="small" variant="ghost" onClick={() => setLoading(!loading)}>
        {loading ? 'Finish loading' : 'Show loading'}
      </Button>
    </div>
  )
}

export function ComponentsPreview() {
  return (
    <Section id="components" tabIndex={-1} className="preview-section">
      <SectionHeading icon={Layers} className="mb-9">
        Components
      </SectionHeading>
      <h3 className="mb-5 text-h5">Buttons</h3>
      <ButtonDemo />
      <Divider className="my-9" />
      <h3 className="mb-5 text-h5">Cards &amp; surfaces</h3>
      <ResponsiveGrid columns={4}>
        <GlassCard className="surface-sample">
          <Layers aria-hidden="true" />
          <h4>Glass</h4>
          <p>Translucent surface with a fine highlight.</p>
        </GlassCard>
        <GlowCard className="surface-sample">
          <Sparkles aria-hidden="true" />
          <h4>Glow</h4>
          <p>Soft cyan light along the lower edge.</p>
        </GlowCard>
        <SpotlightCard className="surface-sample">
          <MousePointer2 aria-hidden="true" />
          <h4>Spotlight</h4>
          <p>A pool of light follows the pointer.</p>
        </SpotlightCard>
        <TiltCard className="surface-sample">
          <Box aria-hidden="true" />
          <h4>Tilt</h4>
          <p>Perspective responds to pointer movement.</p>
        </TiltCard>
      </ResponsiveGrid>
      <h3 className="mt-10 mb-5 text-h5">Badges &amp; feedback</h3>
      <div className="between gap-y-5">
        <div className="cluster gap-2">
          <TechBadge icon={CodeXml}>PHP</TechBadge>
          <TechBadge icon={Box}>Laravel</TechBadge>
          <TechBadge icon={Database}>MySQL</TechBadge>
        </div>
        <div className="cluster gap-2">
          <Badge variant="accent">Active</Badge>
          <Badge variant="success">Ready</Badge>
          <Badge variant="warning">Pending</Badge>
          <Badge variant="error">Error</Badge>
        </div>
      </div>
      <LoadingDemo />
    </Section>
  )
}

export function MotionPreview() {
  const [iteration, replay] = useState(0)
  const { reducedMotion } = useMotionPreferences()
  return (
    <Section id="motion" tabIndex={-1} className="preview-section">
      <div className="between mb-8">
        <SectionHeading icon={AudioLines}>Motion</SectionHeading>
        <MagneticButton
          size="small"
          variant="secondary"
          onClick={() => replay(iteration + 1)}
          disabled={reducedMotion}
        >
          <RotateCcw size={16} />
          Replay
        </MagneticButton>
      </div>
      <ScrollReveal>
        <AnimatedBorder className="rounded-card">
          <GlassCard className="motion-sample overflow-hidden">
            <Parallax
              aria-hidden="true"
              className="pointer-events-none absolute -inset-y-8 inset-x-0 -z-10"
              strength={12}
            >
              <GridBackground />
            </Parallax>
            <div className="between gap-y-8" key={iteration}>
              <div>
                <div className="technical mb-3 text-accent">
                  <RevealText>Text reveal</RevealText>
                </div>
                <h3>
                  <AnimatedText>Motion in layers</AnimatedText>
                </h3>
              </div>
              <div className="flex w-full max-w-[13rem] items-center">
                <CircleDashed className="text-accent" />
                <AnimatedBeam className="flex-1" />
                <FloatingElement>
                  <GradientOrb className="size-12" />
                </FloatingElement>
              </div>
              <div>
                <div className="technical mb-2 text-muted">Counter</div>
                <AnimatedCounter
                  value={50000}
                  suffix="+"
                  className="font-display text-h2 leading-none font-semibold"
                />
              </div>
            </div>
          </GlassCard>
        </AnimatedBorder>
      </ScrollReveal>
    </Section>
  )
}

const portraits = [
  {
    src: hero,
    name: 'Hero portrait',
    alt: 'Stylized cartoon portrait of Ankita Rajpoot in a black puffed-sleeve top and skirt',
    width: 440,
    height: 550,
  },
  {
    src: about,
    name: 'About portrait',
    alt: 'Stylized cartoon portrait of Ankita Rajpoot in a plum embroidered kurta',
    width: 440,
    height: 550,
  },
  {
    src: profile,
    name: 'Profile portrait',
    alt: 'Stylized cartoon portrait of Ankita Rajpoot in a black and gold outfit',
    width: 320,
    height: 400,
  },
]

export function PortraitPreview() {
  return (
    <Section id="portraits" tabIndex={-1} className="preview-section">
      <SectionHeading icon={Image} className="mb-8">
        Portraits
      </SectionHeading>
      <StaggerContainer className="grid gap-grid sm:grid-cols-3">
        {portraits.map(({ src, name, alt, width, height }) => (
          <StaggerItem key={name}>
            <figure>
              <div className="portrait-frame" data-profile={src === profile}>
                <img src={src} alt={alt} loading="lazy" width={width} height={height} />
              </div>
              <figcaption className="between mt-4 gap-1 text-body-sm">
                {name}
                <span className="font-mono text-technical text-muted">
                  {width} × {height} WebP
                </span>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Section>
  )
}
