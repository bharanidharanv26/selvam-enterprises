import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/') || id.includes('node_modules/three-stdlib/')) return 'three-engine'
          if (id.includes('node_modules/@react-three/')) return 'three-react'
          if (id.includes('node_modules/gsap/')) return 'motion'
        },
      },
    },
  },
})
