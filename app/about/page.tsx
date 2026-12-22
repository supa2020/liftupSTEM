import type { Metadata } from 'next'
import { ArrowUpFromLine, Sparkles, MessageCircle, ShieldCheck, Accessibility, Users, Sprout, Compass, Info } from 'lucide-react'
import { PageHeader } from '@/components/site/page-header'
import { Reveal } from '@/components/site/reveal'

export const metadata: Metadata = { title: 'About | LiftUp STEM', description: 'Who we are, why we started, and where LiftUp STEM stands today.' }

const VALUES = [
  { label: 'Curiosity', text: 'We believe every good question is worth asking, no matter your age.', Icon: Sparkles },
  { label: 'Clarity', text: 'We explain ideas in everyday words, without jargon or big formulas.', Icon: MessageCircle },
  { label: 'Honesty', text: 'We say what we know, what we do not know, and where we are still learning.', Icon: ShieldCheck },
  { label: 'Accessibility', text: 'Our content is free and made to be easy to read for everyone.', Icon: Accessibility },
  { label: 'Community', text: 'We learn best together, across schools, generations, and backgrounds.', Icon: Users },
  { label: 'Growth', text: 'We start small, learn from mistakes, and keep improving step by step.', Icon: Sprout },
]

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title="Science made exciting, by students, for everyone" intro="LiftUp STEM is a youth-led initiative from Texas on a mission to turn curiosity about science and technology into confidence and real-world problem solving." />

      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8" aria-labelledby="mission">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <Reveal>
            <p className="eyebrow text-amber-700">Our mission</p>
            <h2 id="mission" className="mt-3 text-3xl font-bold text-teal md:text-4xl">Science should feel welcoming</h2>
            <p className="mt-5 text-lg leading-relaxed text-teal/80">
              Our mission is to make science, technology, and health clear, exciting and open to anyone who is curious, whether you are a student just getting started or an adult who never had the chance to learn this in school. Students break down big ideas in a way anyone can follow, because sometimes the best teacher is someone who just learned it themselves and remembers exactly what made it click.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="rounded-xl bg-white p-7 shadow-md" aria-label="About the founder">
              <div className="flex items-center gap-5">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-teal shadow-inner" role="img" aria-label="Founder photo placeholder">
                  <ArrowUpFromLine className="h-9 w-9 text-amber" aria-hidden="true" />
                </div>
                <div>
                  <p className="eyebrow text-amber-700">Founder</p>
                  <h3 className="mt-1 text-xl font-bold text-teal">A high school student in Texas</h3>
                </div>
              </div>
              <p className="mt-5 leading-relaxed text-teal/80">
                Founded by a high school student in Texas. A Girl Scout and Leo Club member with expertise in FIRST competitive robotics and NASA engagements, the founder stays anonymous while the initiative grows.
              </p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="bg-white/60" aria-labelledby="values">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8">
          <Reveal>
            <p className="eyebrow text-amber-700">What guides us</p>
            <h2 id="values" className="mt-3 text-3xl font-bold text-teal md:text-4xl">Our values</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.label} delay={(i % 3) * 0.08} className="h-full">
                <div className="lift-card group flex h-full gap-4 rounded-xl bg-white p-6 shadow-sm">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-amber-50"><v.Icon className="h-6 w-6 text-amber-700" aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-lg font-bold text-teal"><span className="title-underline">{v.label}</span></h3>
                    <p className="mt-1.5 text-[15px] text-teal/75">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8" aria-labelledby="where">
        <Reveal>
          <div className="rounded-xl bg-teal p-8 text-cream shadow-md md:p-10">
            <div className="flex items-center gap-3"><Compass className="h-7 w-7 text-amber" aria-hidden="true" /><h2 id="where" className="text-2xl font-bold text-cream md:text-3xl">Where we are</h2></div>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-cream/85">
              We want to be upfront: LiftUp STEM is volunteer-led and still in development. No formal partnerships have been established yet. We are building our first explainers and programs one step at a time, and we will keep this page honest and up to date as things change.
            </p>
          </div>
        </Reveal>
        <p className="mt-6 flex items-start gap-2 text-[14px] text-teal/60"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />Health content on this site is educational only, not medical advice.</p>
      </section>
    </>
  )
}
