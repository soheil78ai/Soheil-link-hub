import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { knownUrls, siteConfig } from './src/config/site'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'inject-site-metadata',
      transformIndexHtml(html) {
        return html
          .replaceAll('__CANONICAL_URL__', siteConfig.canonicalUrl)
          .replaceAll('__OFFICIAL_WEBSITE_URL__', siteConfig.officialWebsite)
          .replaceAll('__GITHUB_URL__', knownUrls.github)
          .replaceAll('__INSTAGRAM_URL__', knownUrls.instagram)
      },
    },
  ],
  base: './',
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    assetsInlineLimit: 4096,
  },
})
