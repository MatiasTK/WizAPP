import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  root: 'src/renderer',
  clearScreen: false,
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true
  },
  server: {
    port: 5173,
    strictPort: true
  },
  build: {
    outDir: '../../dist',
    emptyOutDir: true
  }
})
