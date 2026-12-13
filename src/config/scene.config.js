import { BackSide } from 'three'

export const camera = { position: [0, 0, 12], fov: 37, near: 0.1, far: 40 }

// Camera presets per scene. Positions are in scene units.
export const cameras = {
  hero: { position: [0, 0.2, 11], fov: 34, near: 0.1, far: 60 },
  skills: { position: [0, 2.6, 12.5], fov: 38, near: 0.1, far: 60 },
  architecture: { position: [9, 11.5, 10], fov: 30, near: 0.1, far: 80 },
}

// Small displays can use more samples per CSS pixel within a desktop-sized buffer.
export const dprByQuality = { high: [1.25, 2], compact: [1, 3], low: [1, 1.5] }

// Particle and geometry budgets per quality tier.
export const budgets = {
  high: { particles: 260, segments: 192 },
  low: { particles: 90, segments: 112 },
}

// The softboxes face the origin. Thin strips create the long glints along the bevels.
export const studio = {
  obsidian: '#121d29',
  ambient: { color: '#d3efff', intensity: 0.45 },
  metallic: [
    { position: [-4, 6, 3], scale: [8, 2], color: '#e1efff', intensity: 3.5 },
    { position: [-3, 4, 5], scale: [7, 0.28], color: '#ffffff', intensity: 4 },
    { position: [6, 2, 1], scale: [1.4, 8], color: '#deedff', intensity: 2.5 },
    { position: [3, -4, -3], scale: [7, 1], color: '#d0e3ff', intensity: 2 },
    { position: [0, -3, 4], scale: [10, 3], color: '#7c91a5', intensity: 0.6 },
  ],
  cyanRim: [
    { position: [-4, 2, -5], scale: [3, 10], color: '#00d9ff', intensity: 4 },
    { position: [5, -2, -3], scale: [1, 7], color: '#00eaff', intensity: 3 },
    { position: [-4, -3, 1], scale: [4, 0.55], color: '#00bfff', intensity: 3 },
  ],
}

export const finishes = {
  titanium: { color: '#1d2a36', metalness: 0.92, roughness: 0.3, envMapIntensity: 1.25 },
  obsidian: { color: '#0d151d', metalness: 0.8, roughness: 0.22, envMapIntensity: 1.1 },
  edge: { color: '#00d9ff', toneMapped: false },
  glassLite: {
    color: '#9fe9f5',
    metalness: 0.1,
    roughness: 0.08,
    transparent: true,
    opacity: 0.22,
    envMapIntensity: 2,
    clearcoat: 1,
  },
  chrome: { color: '#d2e1ed', metalness: 0.98, roughness: 0.14 },
  brushed: { color: '#94afc5', metalness: 0.87, roughness: 0.36 },
  innerWall: { side: BackSide, color: '#539db7', metalness: 0.87, roughness: 0.12 },
  glass: {
    color: '#b6f4fa',
    attenuationColor: '#00a7c9',
    attenuationDistance: 2.9,
    envMapIntensity: 2.3,
    roughness: 0.06,
    transmission: 1,
    ior: 1.6,
    thickness: 1.3,
  },
}
