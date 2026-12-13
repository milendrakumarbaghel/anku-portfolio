import { Vector3 } from 'three'

const projected = new Vector3()

// Projects a 3D anchor object onto 2D overlay coordinates without creating secondary React roots.
export function syncProjectedLabel(anchor, labelEl, camera, size) {
  if (!anchor || !labelEl) return
  anchor.getWorldPosition(projected).project(camera)
  if (projected.z < -1 || projected.z > 1) {
    labelEl.style.opacity = '0'
    return
  }
  // Snap the anchor to display pixels even when WebGL is drawing at a capped resolution.
  const dpr = window.devicePixelRatio || 1
  const x = Math.round((projected.x * 0.5 + 0.5) * size.width * dpr) / dpr
  const y = Math.round((-projected.y * 0.5 + 0.5) * size.height * dpr) / dpr
  labelEl.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`
  labelEl.style.opacity = ''
}
