import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers()
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000'
  return ['', '/learn', '/programs', '/about', '/get-involved'].map((p: string) => ({ url: `https://${host}${p}` }))
}
