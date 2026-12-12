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
  },
})
