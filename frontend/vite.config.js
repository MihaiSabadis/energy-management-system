import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': { target: 'http://localhost' /* Traefik on port 80 */, changeOrigin: true },
      'ws': { target: 'ws://localhost', ws: true }
    }
  }
})
