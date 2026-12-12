import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    dedupe: ['three'],
  },
  assetsInclude: ['**/*.glb', '**/*.gltf', '**/*.hdr', '**/*.ktx2'],
  server: {
    host: 'localhost',
    fs: {
      // Setting deny replaces Vite's defaults. Keep them alongside the private originals.
      deny: [
        '.env',
        '.env.*',
        '*.{crt,pem,key,p12,pfx,cer,der}',
        '.npmrc',
        '.yarnrc.yml',
        '**/.git/**',
        '**/references/**',
      ],
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    license: { fileName: 'third-party-licenses.md' },
    // Named vendor chunks cache independently of app code. The 3D group is only requested
    // by the lazily imported scenes, so it stays out of the initial load.
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react-vendor', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ },
            {
              name: 'animation-vendor',
              test: /node_modules[\\/](gsap|@gsap|motion|framer-motion|motion-dom|motion-utils|lenis)[\\/]/,
            },
            {
              name: 'three-vendor',
              test: /node_modules[\\/](three|@react-three|postprocessing|three-stdlib|three-mesh-bvh|maath|troika-[^\\/]+|stats-gl|camera-controls|meshline|zustand|its-fine|suspend-react)[\\/]/,
            },
          ],
        },
      },
    },
  },
})
