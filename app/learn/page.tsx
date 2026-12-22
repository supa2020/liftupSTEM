import type { Metadata } from 'next'
import { FlaskConical, Lightbulb, Eye, RefreshCw } from 'lucide-react'
import { PageHeader } from '@/components/site/page-header'
import { Reveal } from '@/components/site/reveal'
import { CategoryTag } from '@/components/site/badges'
import { labNotes, type LabNote } from '@/lib/content'
import { LearnExplorer } from './_components/learn-explorer'

export const metadata: Metadata = { title: 'Learn | LiftUp STEM', description: 'Clear, student-written explainers on AI & Robotics, Health & Bio-Med, and Community Outreach.' }

const VALID = ['all', 'ai-robotics', 'health-biomed', 'community-outreach']

export default async function LearnPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const sp = await searchParams
  const initial = VALID.includes(sp?.category ?? '') ? (sp?.category as string) : 'all'
  return (
    <>
      <PageHeader eyebrow="Learn" title="Big ideas, explained simply" intro="Short, friendly explainers written by students. No background needed, just bring your questions." />
      <LearnExplorer initialCategory={initial} />

      <section className="bg-white/60" aria-labelledby="lab-notes">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:px-8">
          <Reveal>
            <p className="eyebrow text-amber-700">Lab Notes</p>
            <h2 id="lab-notes" className="mt-3 flex items-center gap-3 text-3xl font-bold text-teal md:text-4xl"><FlaskConical className="h-8 w-8 text-amber" aria-hidden="true" />Honest notes from our experiments</h2>
            <p className="mt-3 max-w-2xl text-teal/75">Not everything works the first time. Here is what we tried, what happened, and what we would do differently.</p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {labNotes?.map?.((n: LabNote, i: number) => (
              <Reveal key={n?.title ?? i} delay={i * 0.08} className="h-full">
                <article className="lift-card group flex h-full flex-col rounded-xl bg-white p-6 shadow-sm">
                  <CategoryTag id={n?.category} />
                  <h3 className="mt-3 text-xl font-bold text-teal"><span className="title-underline">{n?.title}</span></h3>
                  <dl className="mt-5 space-y-4 text-[15px]">
                    {[
                      { label: 'What we tried', text: n?.tried, Icon: Lightbulb },
                      { label: 'What happened', text: n?.happened, Icon: Eye },
                      { label: "What we'd change", text: n?.change, Icon: RefreshCw },
                    ].map((row) => (
                      <div key={row.label} className="rounded-lg bg-cream p-4">
                        <dt className="flex items-center gap-2 font-semibold text-teal"><row.Icon className="h-4 w-4 text-amber-700" aria-hidden="true" />{row.label}</dt>
                        <dd className="mt-1 text-teal/75">{row.text}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              </Reveal>
            )) ?? null}
          </div>
        </div>
      </section>
    </>
  )
}
