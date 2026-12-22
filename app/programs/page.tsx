import type { Metadata } from 'next'
import Link from 'next/link'
import { CalendarDays, Download, UsersRound, ArrowRight } from 'lucide-react'
import { PageHeader } from '@/components/site/page-header'
import { Reveal } from '@/components/site/reveal'
import { CategoryIcon, StatusBadge, StatusLegend } from '@/components/site/badges'
import { categories, programs, learnItems, type Program, type LearnItem, type Category } from '@/lib/content'

export const metadata: Metadata = { title: 'Programs | LiftUp STEM', description: 'What LiftUp STEM is building, and where each effort stands, organized by AI & Robotics, Health & Bio-Med, and Community Outreach.' }

export default function ProgramsPage() {
  return (
    <>
      <PageHeader eyebrow="Programs" title="Our programs" intro="Here is what we are building, and where each effort stands. Everything is grouped into our three areas." />

      <section className="mx-auto max-w-[1200px] px-5 py-14 md:px-8" aria-label="Program list">
        <Reveal><StatusLegend /></Reveal>

        <div className="mt-14 space-y-20">
          {categories.map((c: Category) => {
            const catPrograms = programs.filter((p: Program) => p.category === c.id)
            const catLearn = learnItems.filter((l: LearnItem) => l.category === c.id)
            return (
              <div key={c.id} id={c.id} className="scroll-mt-28">
                <Reveal>
                  <div className="flex items-start gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-white shadow-md" style={{ backgroundColor: c.color }}>
                      <CategoryIcon icon={c.icon} className="h-7 w-7" />
                    </span>
                    <div>
                      <h2 className="text-2xl font-bold text-teal md:text-3xl">{c.label}</h2>
                      <p className="mt-2 max-w-2xl text-teal/75">{c.description}</p>
                    </div>
                  </div>
                </Reveal>

                <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {catPrograms.map((p: Program, i: number) => (
                    <Reveal key={p.title} delay={(i % 3) * 0.08} className="h-full">
                      <article className="lift-card group flex h-full flex-col rounded-xl bg-white p-6 shadow-sm">
                        <div className="flex items-center justify-end">
                          <StatusBadge status={p.status} />
                        </div>
                        <h3 className="mt-3 text-xl font-bold text-teal"><span className="title-underline">{p.title}</span></h3>
                        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-teal/75">{p.description}</p>
                        <div className="mt-5 flex gap-3 rounded-lg bg-cream p-4 text-[15px]">
                          <UsersRound className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" aria-hidden="true" />
                          <p><span className="font-semibold text-teal">Who it serves: </span><span className="text-teal/75">{p.serves}</span></p>
                        </div>
                        {p.link ? (
                          <a href={p.link} target={p.link.startsWith('http') ? '_blank' : undefined} rel={p.link.startsWith('http') ? 'noopener noreferrer' : undefined} className="mt-4 inline-flex items-center gap-1.5 font-semibold text-teal hover:text-amber-700">Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                        ) : null}
                      </article>
                    </Reveal>
                  ))}
                </div>

                {catLearn.length > 0 && (
                  <Reveal>
                    <div className="mt-8 rounded-xl border border-teal/10 bg-cream p-6 md:p-8">
                      <p className="eyebrow text-amber-700">Explainers in this area</p>
                      <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                        {catLearn.map((l: LearnItem) => (
                          <li key={l.title}>
                            <Link href={`/learn?category=${c.id}`} className="group flex items-start justify-between gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-white">
                              <span className="font-medium text-teal">{l.title}</span>
                              <span className="mt-0.5 shrink-0"><StatusBadge status={l.status} /></span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link href={`/learn?category=${c.id}`} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-teal hover:text-amber-700">
                        Read these explainers <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </Reveal>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-white/60" aria-label="Events and downloads">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-5 py-16 md:grid-cols-2 md:px-8">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-xl bg-teal p-8 text-cream shadow-md">
              <CalendarDays className="h-9 w-9 text-amber" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-bold text-cream">Events</h2>
              <p className="mt-3 text-cream/80">No events scheduled yet. Check back soon.</p>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <div className="flex h-full flex-col rounded-xl bg-white p-8 shadow-sm">
              <Download className="h-9 w-9 text-amber-700" aria-hidden="true" />
              <h2 className="mt-4 text-2xl font-bold text-teal">Downloads</h2>
              <p className="mt-3 text-teal/75">Free printable guides and activity sheets will appear here as they are finished.</p>
              <span className="mt-5 inline-flex w-fit rounded-full bg-amber-50 px-3 py-1 text-[13px] font-semibold text-amber-700">Coming soon</span>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
