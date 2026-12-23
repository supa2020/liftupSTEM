import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/site-url'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/learn', '/programs', '/about', '/get-involved'].map((p: string) => ({ url: `${SITE_URL}${p}` }))
}
