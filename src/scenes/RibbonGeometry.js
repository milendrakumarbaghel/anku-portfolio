import { BufferGeometry, Curve, Float32BufferAttribute, Vector3 } from 'three'

const turn = Math.PI * 2

class Trefoil extends Curve {
  getPoint(progress, target = new Vector3()) {
    const t = turn * progress
    return target.set(
      Math.sin(t) + 1.85 * Math.sin(2 * t),
      Math.cos(t) - 1.85 * Math.cos(2 * t),
      -1.22 * Math.sin(3 * t),
    )
  }
}

// Sweep a softly bevelled superellipse around the knot. Both seams share
// vertices so studio reflections stay continuous where the ribbon closes.
export class RibbonGeometry extends BufferGeometry {
  constructor() {
    super()
    const rings = 288
    const sides = 48
    const path = new Trefoil()
    const { normals, binormals } = path.computeFrenetFrames(rings, true)
    const positions = []
    const triangles = []
    const point = new Vector3()
    for (let ring = 0; ring < rings; ring++) {
      const progress = ring / rings
      const center = path.getPointAt(progress)
      const twist = progress * turn + 0.55
      const nextRing = (ring + 1) % rings

      for (let side = 0; side < sides; side++) {
        const angle = (side / sides) * turn
        const radius = (Math.cos(angle) ** 4 + Math.sin(angle) ** 4) ** -0.25
        const width = radius * Math.cos(angle) * 0.76
        const depth = radius * Math.sin(angle) * 0.42
        point
          .copy(center)
          .addScaledVector(normals[ring], width * Math.cos(twist) - depth * Math.sin(twist))
          .addScaledVector(binormals[ring], width * Math.sin(twist) + depth * Math.cos(twist))
        positions.push(point.x, point.y, point.z)

        const nextSide = (side + 1) % sides
        const a = ring * sides + side
        const b = ring * sides + nextSide
        const c = nextRing * sides + nextSide
        const d = nextRing * sides + side
        triangles.push(a, b, d, b, c, d)
      }
    }
    this.setIndex(triangles)
    this.setAttribute('position', new Float32BufferAttribute(positions, 3))
    this.computeVertexNormals()
  }
}
