'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Menu, X, ChevronDown } from 'lucide-react'
import { categories } from '@/lib/content'

type SubLink = { href: string; label: string }

export const NAV_LINKS: { href: string; label: string; sub?: SubLink[] }[] = [
  { href: '/', label: 'Home' },
  { href: '/#mission', label: 'Mission' },
  { href: '/#impact', label: 'Impact' },
  {
    href: '/programs',
    label: 'Programs',
    sub: categories.map((c) => ({ href: `/programs#${c.id}`, label: c.label })),
  },
  { href: '/about', label: 'About' },
  { href: '/get-involved', label: 'Get Involved' },
]

export function SiteNav() {
  const pathname = usePathname() ?? '/'
  const [open, setOpen] = useState(false)
  const [expanded, setExpanded] = useState<string | null>(null)

  useEffect(() => { setOpen(false); setExpanded(null) }, [pathname])

  // Lock background scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname?.startsWith?.(href))

  return (
    <header className="sticky top-0 z-50 border-b border-teal/10 bg-cream/90 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between px-5 md:px-8">
        <Link href="/" aria-label="LiftUp STEM home" className="flex shrink-0 items-center">
          <Image src="/logo.png" alt="LiftUp STEM logo" width={160} height={58} priority className="h-12 w-auto" />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href} className="group relative">
              <Link
                href={l.href}
                aria-current={isActive(l.href) ? 'page' : undefined}
                className={`relative inline-flex items-center gap-1 rounded-md px-3 py-2 text-[15px] font-medium transition-colors ${
                  isActive(l.href) ? 'text-teal' : 'text-teal/70 hover:text-teal'
                }`}
              >
                {l.label}
                {l.sub && <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" aria-hidden="true" />}
                <span
                  className={`absolute inset-x-3 -bottom-0.5 h-[3px] rounded-full bg-amber transition-transform duration-300 ${
                    isActive(l.href) ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>

              {l.sub && (
                <div className="invisible absolute left-0 top-full pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="w-60 overflow-hidden rounded-xl border border-teal/10 bg-white py-2 shadow-xl">
                    {l.sub.map((s) => (
                      <li key={s.href}>
                        <Link
                          href={s.href}
                          className="block px-4 py-2.5 text-[15px] font-medium text-teal/80 transition-colors hover:bg-amber-50 hover:text-teal"
                        >
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-md p-2 text-teal md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </nav>

      <div id="mobile-menu" className={`border-t border-teal/10 bg-cream md:hidden ${open ? 'block' : 'hidden'}`}>
        <ul className="mx-auto flex max-w-[1200px] flex-col px-5 py-3">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <div className="flex items-center">
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  className={`flex-1 rounded-md px-3 py-3 text-lg font-medium ${
                    isActive(l.href) ? 'bg-teal text-cream' : 'text-teal hover:bg-teal/5'
                  }`}
                >
                  {l.label}
                </Link>
                {l.sub && (
                  <button
                    type="button"
                    className="ml-1 rounded-md p-2 text-teal"
                    aria-label={`${expanded === l.href ? 'Hide' : 'Show'} ${l.label} categories`}
                    aria-expanded={expanded === l.href}
                    onClick={() => setExpanded((v) => (v === l.href ? null : l.href))}
                  >
                    <ChevronDown className={`h-5 w-5 transition-transform ${expanded === l.href ? 'rotate-180' : ''}`} />
                  </button>
                )}
              </div>
              {l.sub && expanded === l.href && (
                <ul className="mb-1 ml-3 border-l border-teal/15 pl-3">
                  {l.sub.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="block rounded-md px-3 py-2.5 text-[15px] font-medium text-teal/75 hover:bg-teal/5 hover:text-teal">
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
