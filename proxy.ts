import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Next.js 16 replaces middleware.ts with proxy.ts. We use it to attach baseline
// security headers to every response. We deliberately DO NOT set X-Frame-Options or a
// frame-ancestors CSP, so the app keeps rendering inside the platform preview iframe.
export function proxy(_request: NextRequest) {
  const response = NextResponse.next()
  response.headers.set('X-Content-Type-Options', 'nosniff')
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  response.headers.set('X-DNS-Prefetch-Control', 'on')
  response.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload')
  response.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), browsing-topics=()')
  return response
}

export const config = {
  // Apply to all routes except Next internals and static assets.
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
