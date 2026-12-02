import type { MetadataRoute } from 'next'

/**
 * Makes the site installable on a phone home screen. Icons are the shop
 * monogram on the cream background used across the page.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ofure's Closet — Akpakpava, Benin City",
    short_name: "Ofure's Closet",
    description:
      'Clothes from a friendly boutique in Akpakpava, Benin City. Ask about a size, delivery or an order.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#ffffff',
    lang: 'en-NG',
    icons: [
      { src: '/pwa-icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/pwa-icon-512.png', sizes: '512x512', type: 'image/png' },
      {
        src: '/pwa-icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  }
}
