import { defineConfig, fontProviders } from 'astro/config'

export default defineConfig({
  site: 'https://www.luisgarrido.it.com',
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: 'Geist',
      cssVariable: '--font-geist',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin']
    }
  ],
  // The home page reuses the images in /banner, outside this package
  vite: { server: { fs: { allow: ['../..'] } } }
})
