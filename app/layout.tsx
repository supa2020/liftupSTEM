import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'
import { ChunkLoadErrorHandler } from '@/components/chunk-load-error-handler'
import { SiteNav } from '@/components/site/site-nav'
import { SiteFooter } from '@/components/site/site-footer'
import { CustomCursor } from '@/components/site/custom-cursor'
import { SiteAnalytics } from '@/components/site/site-analytics'

export const dynamic = 'force-dynamic'

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' })
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-display' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export async function generateMetadata() {
  return {
    metadataBase: new URL(process.env.NEXTAUTH_URL ?? 'http://localhost:3000'),
    title: { default: 'LiftUp STEM: Curiosity can create change', template: '%s · LiftUp STEM' },
    description: 'Youth-led STEM that turns curiosity about science, technology and health into confidence and real-world problem solving. AI & Robotics, Health & Bio-Med, and Community Outreach.',
    icons: { icon: '/favicon.svg', shortcut: '/favicon.svg', apple: '/icon-192.png' },
    manifest: '/manifest.webmanifest',
    appleWebApp: { capable: true, title: 'LiftUp STEM' },
    openGraph: {
      type: 'website',
      siteName: 'LiftUp STEM',
      title: 'LiftUp STEM: Curiosity can create change',
      description: 'Youth-led STEM that turns curiosity into confidence and real-world problem solving, for curious students and adults alike.',
      images: [{ url: '/og-image-v2.png', width: 1200, height: 630, alt: 'LiftUp STEM' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'LiftUp STEM: Curiosity can create change',
      description: 'Youth-led STEM that turns curiosity into confidence and real-world problem solving, for curious students and adults alike.',
      images: ['/og-image-v2.png'],
    },
  }
}

export const viewport = { themeColor: '#113746' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js" async></script>
      </head>
      <body className={`${inter.variable} ${grotesk.variable} ${mono.variable} font-sans`} suppressHydrationWarning>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-amber focus:px-4 focus:py-2 focus:text-teal">
          Skip to content
        </a>
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
        <CustomCursor />
        <Toaster />
        <ChunkLoadErrorHandler />
        <SiteAnalytics />
      </body>
    </html>
  )
}
