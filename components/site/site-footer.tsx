import Link from 'next/link'
import Image from 'next/image'
import { Linkedin, Facebook, Instagram } from 'lucide-react'

const LINKS = [
  { href: '/#mission', label: 'Mission' },
  { href: '/#impact', label: 'Impact' },
  { href: '/learn', label: 'Learn' },
  { href: '/programs', label: 'Programs' },
  { href: '/about', label: 'About' },
  { href: '/get-involved', label: 'Get Involved' },
  { href: 'https://forms.gle/nKHLWkEJwscu9J486', label: 'Contact' },
]

const SOCIALS = [
  { href: 'https://www.linkedin.com', label: 'LinkedIn', Icon: Linkedin },
  { href: 'https://www.facebook.com', label: 'Facebook', Icon: Facebook },
  { href: 'https://www.instagram.com', label: 'Instagram', Icon: Instagram },
]

export function SiteFooter() {
  return (
    <footer className="bg-teal text-cream">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr] md:px-8">
        <div>
          <div className="inline-flex rounded-lg bg-cream px-4 py-3 shadow-md">
            <Image src="/logo.png" alt="LiftUp STEM logo" width={160} height={58} className="h-11 w-auto" />
          </div>
          <p className="mt-5 max-w-md text-cream/80">
            A youth-led initiative from Texas, turning curiosity about science, technology and health into confidence, problem solving, and ideas that can change the world.
          </p>
          <div className="mt-6 flex gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-lg bg-cream/10 text-cream/85 transition-colors hover:bg-amber hover:text-teal"
              >
                <s.Icon className="h-5 w-5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
        <div className="md:justify-self-end">
          <p className="eyebrow text-amber">Explore</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-8 gap-y-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                {l.href.startsWith('http') ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-cream/85 transition-colors hover:text-amber">{l.label}</a>
                ) : (
                  <Link href={l.href} className="text-cream/85 transition-colors hover:text-amber">{l.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-2 px-5 py-6 text-sm text-cream/60 md:flex-row md:justify-between md:px-8">
          <p>© {2026} LiftUp STEM · Youth-led · Problem solving · Giving back</p>
          <p>Health content is educational only, not medical advice.</p>
        </div>
      </div>
    </footer>
  )
}
