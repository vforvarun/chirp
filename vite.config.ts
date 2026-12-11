import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/chirp/',
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Chirp! Talking & listening play',
        short_name: 'Chirp!',
        description: 'Free speech and language play for children aged 3–7, with strategies for parents.',
        theme_color: '#ffbe0b',
        background_color: '#fff8e6',
        display: 'standalone',
        icons: [
          { src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' },
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,webp,woff,woff2,ttf}'], navigateFallbackDenylist: [/\/voice\//], maximumFileSizeToCacheInBytes: 4 * 1024 * 1024 },
    }),
  ],
})
