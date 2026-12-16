import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/the-room-remembers-website/',
  build: { target: 'es2020', assetsInlineLimit: 0, assetsDir: 'build' },
})
