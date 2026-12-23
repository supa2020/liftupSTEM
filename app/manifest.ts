import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'LiftUp STEM',
    short_name: 'LiftUp STEM',
    description: 'Youth-led STEM that turns curiosity into confidence and real-world problem solving.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F7F6F1',
    theme_color: '#113746',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    ],
  }
}
