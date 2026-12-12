import { Vector3 } from 'three'

const projected = new Vector3()
const camPos = new Vector3()
const camDir = new Vector3()
const delta = new Vector3()

// Projects a 3D anchor object onto 2D overlay coordinates without creating secondary React roots.
export function syncProjectedLabel(anchor, labelEl, camera, size) {
  if (!anchor || !labelEl) return
  anchor.getWorldPosition(projected)
  camera.getWorldPosition(camPos)
  camera.getWorldDirection(camDir)
  const behind = delta.subVectors(projected, camPos).angleTo(camDir) > Math.PI / 2
  if (behind) {
    labelEl.style.opacity = '0'
    return
  }
  projected.project(camera)
  const x = (projected.x * 0.5 + 0.5) * size.width
  const y = (-projected.y * 0.5 + 0.5) * size.height
  labelEl.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%)`
  labelEl.style.opacity = ''
}
