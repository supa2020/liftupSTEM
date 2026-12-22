'use client'

import dynamic from 'next/dynamic'

// Heavy canvas globe is loaded only on the client, after the page is interactive,
// so it never weighs down the initial (mobile) load.
const DotGlobe = dynamic(() => import('./dot-globe').then((m) => m.DotGlobe), {
  ssr: false,
  loading: () => (
    <div className="mx-auto aspect-square w-full max-w-[420px] animate-pulse rounded-full bg-teal/5" aria-hidden="true" />
  ),
})

export function DotGlobeLazy() {
  return <DotGlobe />
}
