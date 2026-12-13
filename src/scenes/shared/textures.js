import { CanvasTexture } from 'three'

let dot

// Soft round sprite for point particles.
export function dotTexture() {
  if (dot) return dot
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 64
  const context = canvas.getContext('2d')
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255,255,255,1)')
  gradient.addColorStop(0.35, 'rgba(160,245,255,0.8)')
  gradient.addColorStop(1, 'rgba(0,217,255,0)')
  context.fillStyle = gradient
  context.fillRect(0, 0, 64, 64)
  dot = new CanvasTexture(canvas)
  return dot
}
