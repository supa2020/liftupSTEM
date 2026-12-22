import { Reveal } from './reveal'

export function PageHeader({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: string }) {
  return (
    <section className="dot-grid relative overflow-hidden border-b border-teal/10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber/20 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1200px] px-5 pb-14 pt-16 md:px-8 md:pb-20 md:pt-24">
        <Reveal>
          <p className="eyebrow text-amber-700">{eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-[1.08] text-teal md:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-teal/75 md:text-xl">{intro}</p>
        </Reveal>
      </div>
    </section>
  )
}
