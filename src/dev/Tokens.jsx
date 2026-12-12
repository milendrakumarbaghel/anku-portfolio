import { useRef, useState, useEffect } from 'react'
import { Braces, Check, Copy, Palette, X } from 'lucide-react'
import { ResponsiveGrid, Section } from '@/components/layout'
import { Button, IconButton, SectionHeading } from '@/components/ui'
import { palette } from '@/config/theme.config'
import tokenSource from '@/styles/tokens.css?raw'
import typeSource from '@/styles/typography.css?raw'

const declarations = [tokenSource, typeSource].flatMap(
  (source) => source.match(/^\s*--[\w-]+:[^;]+;/gm) ?? [],
)
const cssTokens = ':root {\n' + declarations.map((rule) => '  ' + rule.trim()).join('\n') + '\n}'

function useCopy() {
  const [message, setMessage] = useState('')
  const timer = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  async function copy(text, label) {
    clearTimeout(timer.current)
    try {
      await navigator.clipboard.writeText(text)
      setMessage(label + ' copied')
    } catch {
      setMessage('Clipboard unavailable. Select the text to copy it.')
    }
    timer.current = setTimeout(() => setMessage(''), 2200)
  }
  return { message, copy }
}

export function TokenDialog({ ref }) {
  const { message, copy } = useCopy()
  return (
    <dialog
      aria-labelledby="token-title"
      className="token-dialog"
      ref={ref}
      data-lenis-prevent
      onClick={(event) => {
        if (event.target === event.currentTarget) ref.current.close()
      }}
    >
      <div className="flex max-h-[80svh] flex-col">
        <div className="flex items-center justify-between border-b border-line p-5">
          <SectionHeading icon={Braces} id="token-title" className="text-h4">
            Design tokens
          </SectionHeading>
          <IconButton label="Close tokens" onClick={() => ref.current.close()}>
            <X size={20} />
          </IconButton>
        </div>
        <pre
          tabIndex={0}
          className="min-h-0 overflow-auto p-6 text-caption text-secondary focus-visible:-outline-offset-4"
        >
          <code>{cssTokens}</code>
        </pre>
        <div className="between border-t border-line p-4">
          <span role="status" className="caption text-secondary">
            {message}
          </span>
          <Button size="small" onClick={() => copy(cssTokens, 'CSS')}>
            <Copy size={16} />
            Copy CSS
          </Button>
        </div>
      </div>
    </dialog>
  )
}

function swatchValue(name, format) {
  const token = getComputedStyle(document.documentElement)
    .getPropertyValue('--color-' + name)
    .trim()
  if (format === 'HEX') return token.toUpperCase()
  const rgb = token
    .slice(1)
    .match(/../g)
    .map((pair) => parseInt(pair, 16))
  return 'rgb(' + rgb.join(', ') + ')'
}

export function PalettePreview() {
  const [format, setFormat] = useState('HEX')
  const { message, copy } = useCopy()
  return (
    <Section id="color" tabIndex={-1} className="preview-section">
      <div className="between mb-7">
        <SectionHeading icon={Palette}>Color palette</SectionHeading>
        <div className="segmented" role="group" aria-label="Color format">
          {['HEX', 'RGB'].map((value) => (
            <button
              type="button"
              key={value}
              aria-pressed={format === value}
              onClick={() => setFormat(value)}
            >
              {value}
            </button>
          ))}
        </div>
      </div>
      <ResponsiveGrid columns={6} className="gap-x-4 gap-y-6">
        {palette.map(([name, label]) => {
          const value = swatchValue(name, format)
          const copied = message === label + ' copied'
          return (
            <button
              type="button"
              key={name}
              className="swatch group"
              aria-label={'Copy ' + label + ' ' + value}
              onClick={() => copy(value, label)}
            >
              <span
                className="block h-24 rounded-xl border border-white/15 sm:h-28"
                style={{ backgroundColor: 'var(--color-' + name + ')' }}
              />
              <span className="mt-3 flex items-center justify-between gap-1 font-medium text-primary">
                {label}
                {copied ? (
                  <Check size={15} className="text-accent" />
                ) : (
                  <Copy size={15} className="text-muted group-hover:text-accent" />
                )}
              </span>
              <span className="font-mono text-technical text-muted sm:text-caption">{value}</span>
            </button>
          )
        })}
      </ResponsiveGrid>
      <div role="status" className="copy-notice">
        {message}
      </div>
    </Section>
  )
}
