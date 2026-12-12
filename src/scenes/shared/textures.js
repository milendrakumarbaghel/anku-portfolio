import { CanvasTexture, SRGBColorSpace } from 'three'
import { techIcons, techLabels } from '@/data/technologies'

// Textures are drawn from local SVG path data and the self-hosted fonts, so scenes make no
// network requests. They are cached for the session and shared across scenes.
const cache = new Map()

function finish(canvas) {
  const texture = new CanvasTexture(canvas)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = 4
  return texture
}

function drawIcon(context, name, x, y, size, color) {
  const icon = techIcons[name]
  if (!icon) return
  context.save()
  context.translate(x, y)
  context.scale(size / 24, size / 24)
  if (icon.kind === 'brand') {
    context.fillStyle = color
    context.fill(new Path2D(icon.path))
  } else {
    context.strokeStyle = color
    context.lineWidth = 1.9
    context.lineCap = 'round'
    context.lineJoin = 'round'
    icon.paths.forEach((d) => context.stroke(new Path2D(d)))
  }
  context.restore()
}

// Short labels keep the token text large enough to read at small on-screen sizes.
const tokenLabels = { javascript: 'JS', rest: 'REST' }

// Square token face: icon above a monospace label.
export function tokenTexture(
  name,
  { color = '#dffaff', label = tokenLabels[name] ?? techLabels[name] ?? name } = {},
) {
  const key = `token:${name}:${color}`
  if (cache.has(key)) return cache.get(key)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 256
  const context = canvas.getContext('2d')
  drawIcon(context, name, 83, 26, 90, color)
  context.fillStyle = color
  context.font = '700 44px "JetBrains Mono", ui-monospace, monospace'
  context.textAlign = 'center'
  context.textBaseline = 'middle'
  context.fillText(label.toUpperCase(), 128, 188, 236)
  const texture = finish(canvas)
  cache.set(key, texture)
  return texture
}

// Icon-only face for nodes whose labels are rendered as HTML.
export function iconTexture(name, color = '#dffaff') {
  const key = `icon:${name}:${color}`
  if (cache.has(key)) return cache.get(key)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 128
  const context = canvas.getContext('2d')
  drawIcon(context, name, 24, 24, 80, color)
  const texture = finish(canvas)
  cache.set(key, texture)
  return texture
}

// Translucent "holographic" code panel. Lines are illustrative, not production code.
export function panelTexture(key, { title, lines }) {
  const id = `panel:${key}`
  if (cache.has(id)) return cache.get(id)
  const canvas = document.createElement('canvas')
  canvas.width = 640
  canvas.height = 400
  const context = canvas.getContext('2d')
  context.fillStyle = 'rgba(10, 22, 32, 0.72)'
  context.strokeStyle = 'rgba(0, 217, 255, 0.45)'
  context.lineWidth = 2
  context.beginPath()
  context.roundRect(2, 2, 636, 396, 22)
  context.fill()
  context.stroke()
  ;['#f87171', '#fbbf24', '#34d399'].forEach((dot, index) => {
    context.fillStyle = dot
    context.globalAlpha = 0.7
    context.beginPath()
    context.arc(34 + index * 22, 34, 6, 0, Math.PI * 2)
    context.fill()
  })
  context.globalAlpha = 1
  context.fillStyle = 'rgba(203, 213, 225, 0.8)'
  context.font = '500 18px "JetBrains Mono", ui-monospace, monospace'
  context.fillText(title, 110, 41)
  context.font = '400 16px "JetBrains Mono", ui-monospace, monospace'
  lines.forEach(([text, tone], index) => {
    context.fillStyle =
      tone === 'accent' ? '#5ee9ff' : tone === 'muted' ? 'rgba(148, 163, 184, 0.75)' : '#e2f3fb'
    context.fillText(text, 30, 102 + index * 42)
  })
  const texture = finish(canvas)
  cache.set(id, texture)
  return texture
}

// Soft round sprite for point particles.
export function dotTexture() {
  if (cache.has('dot')) return cache.get('dot')
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.35, 'rgba(160,245,255,0.8)')
  gradient.addColorStop(1, 'rgba(0,217,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  const texture = new CanvasTexture(canvas)
  cache.set('dot', texture)
  return texture
}
