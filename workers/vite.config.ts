import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [cloudflare()],
  // Astro's build output, served as Workers static assets
  publicDir: 'frontend/dist',
  build: {
    minify: true
  }
})
