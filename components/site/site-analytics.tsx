'use client'

import Script from 'next/script'

/**
 * Visitor analytics. Every provider below is OFF unless its environment
 * variable is set, so the site ships clean and you turn on whichever host
 * you deploy to. See CONTENT_GUIDE.md -> "Tracking visitors".
 *
 *  NEXT_PUBLIC_GA_MEASUREMENT_ID  Google Analytics 4 id (G-XXXXXXXXXX). Works on ANY host.
 *  NEXT_PUBLIC_CF_BEACON_TOKEN    Cloudflare Web Analytics beacon token.
 *  NEXT_PUBLIC_VERCEL_ANALYTICS   Set to "1" for Vercel Web Analytics (also enable it in the Vercel dashboard).
 */

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
const CF_TOKEN = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN
const VERCEL_ON = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === '1'

export function SiteAnalytics() {
  return (
    <>
      {GA_ID ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
          </Script>
        </>
      ) : null}

      {CF_TOKEN ? (
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={`{"token": "${CF_TOKEN}"}`}
          strategy="afterInteractive"
        />
      ) : null}

      {VERCEL_ON ? (
        <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />
      ) : null}
    </>
  )
}
