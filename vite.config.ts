import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    rollupOptions: {
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          // Keep React separate so the entry never eagerly imports the 3D vendor chunk.
          if (/node_modules\/(react|react-dom|scheduler)\//.test(id)) return 'react-vendor'
          if (id.includes('node_modules/three/build/three.core')) return 'three-core'
          if (id.includes('node_modules/three/') || id.includes('node_modules/three-stdlib/')) return 'three-engine'
          if (id.includes('node_modules/@react-three/')) return 'three-react'
          if (id.includes('node_modules/gsap/')) return 'motion'
        },
      },
    },
  },
})
