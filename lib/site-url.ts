// Public site address, resolved at build time. It is used for the sitemap, robots.txt
// and for the ABSOLUTE social-share image/icon URLs (Open Graph / Twitter cards).
//
// Order of preference:
//   1. NEXT_PUBLIC_SITE_URL  - set this on any host (recommended), e.g.
//      https://liftupstem.vercel.app  or  https://liftupstem.workers.dev
//   2. VERCEL_PROJECT_PRODUCTION_URL - Vercel sets this automatically at build time
//      (hostname only, no protocol) so share previews work even without step 1.
//   3. NEXTAUTH_URL  - legacy fallback.
//   4. localhost - local dev only.
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXTAUTH_URL
  if (explicit) return explicit
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  if (vercel) return `https://${vercel}`
  return 'http://localhost:3000'
}

export const SITE_URL = resolveSiteUrl().replace(/\/+$/, '')
