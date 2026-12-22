import type { Metadata } from 'next'
import { PenLine, ClipboardCheck, Presentation, Check, Clock, ArrowRight, FileText, Mail } from 'lucide-react'
import { PageHeader } from '@/components/site/page-header'
import { Reveal } from '@/components/site/reveal'
import { siteConfig } from '@/lib/content'

export const metadata: Metadata = { title: 'Get Involved | LiftUp STEM', description: 'Help LiftUp STEM grow as a student contributor, reviewer, or Teach-It-Forward host.' }

const ROLES = [
  {
    title: 'Student Contributor', Icon: PenLine,
    text: 'Help write, draw, or record simple explainers on topics you enjoy. You do not need to be an expert, just curious and willing to learn.',
    tasks: ['Pick a topic and research it with our help', 'Write or film a short, easy-to-follow explainer', 'Give friendly feedback on other students’ work'],
  },
  {
    title: 'Reviewer & Advisor', Icon: ClipboardCheck,
    text: 'Teachers, professionals, and experienced learners can help us keep things accurate. A quick read from you makes our explanations clearer and more trustworthy.',
    tasks: ['Read drafts and point out anything unclear or incorrect', 'Suggest simpler ways to explain tricky ideas', 'Share advice with student contributors'],
  },
  {
    title: 'Teach-It-Forward Host', Icon: Presentation,
    text: 'Bring an explainer to your library, school, club, or senior center. You share what you learned with people in your own community.',
    tasks: ['Lead a short, relaxed session using our materials', 'Answer questions in everyday language', 'Tell us what worked so we can improve'],
  },
]

export default function GetInvolvedPage() {
  return (
    <>
      <PageHeader eyebrow="Get Involved" title="Every curious person helps this grow." intro="Whether you are a student, a teacher, or simply someone who loves learning, there is a place for you here." />

      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8" aria-label="Ways to help">
        <div className="grid gap-6 md:grid-cols-3">
          {ROLES.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08} className="h-full">
              <article className="lift-card group flex h-full flex-col rounded-xl bg-white p-7 shadow-sm">
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-teal"><r.Icon className="h-7 w-7 text-amber" aria-hidden="true" /></span>
                <h2 className="mt-5 text-xl font-bold text-teal"><span className="title-underline">{r.title}</span></h2>
                <p className="mt-3 text-[15px] leading-relaxed text-teal/75">{r.text}</p>
                <h3 className="mt-6 text-[15px] font-semibold text-teal">What you&apos;d do</h3>
                <ul className="mt-3 space-y-2.5">
                  {r.tasks.map((t) => (
                    <li key={t} className="flex gap-2.5 text-[15px] text-teal/80"><Check className="mt-0.5 h-5 w-5 shrink-0 text-leaf" aria-hidden="true" />{t}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {siteConfig.resources.length > 0 && (
        <section aria-labelledby="resources-title">
          <div className="mx-auto max-w-[1200px] px-5 pb-4 md:px-8">
            <Reveal>
              <p className="eyebrow text-amber-700">Resources</p>
              <h2 id="resources-title" className="mt-2 text-3xl font-bold text-teal md:text-4xl">Brochures &amp; links</h2>
            </Reveal>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {siteConfig.resources.map((r, i) => (
                <Reveal key={r.title} delay={(i % 3) * 0.08} className="h-full">
                  <a href={r.href} target="_blank" rel="noopener noreferrer" className="lift-card group flex h-full flex-col rounded-xl bg-white p-6 shadow-sm">
                    <FileText className="h-8 w-8 text-amber-700" aria-hidden="true" />
                    <h3 className="mt-4 text-lg font-bold text-teal"><span className="title-underline">{r.title}</span></h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-teal/75">{r.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-teal group-hover:text-amber-700">Open <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {siteConfig.getInvolvedFormUrl ? (
        <section id="interest-form" className="bg-white/60" aria-labelledby="form-title">
          <div className="mx-auto max-w-[760px] px-5 py-16 text-center md:px-8">
            <Reveal>
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-teal"><PenLine className="h-7 w-7 text-amber" aria-hidden="true" /></span>
              <p className="eyebrow mt-5 text-amber-700">Join us</p>
              <h2 id="form-title" className="mt-3 text-3xl font-bold text-teal md:text-4xl">Ready to get involved?</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-teal/75">Tell us a little about yourself and how you would like to help. It only takes a minute.</p>
              <a href={siteConfig.getInvolvedFormUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3 font-semibold text-cream shadow-md transition-colors hover:bg-teal/90">
                Open the sign-up form <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </a>
              <p className="mt-6 text-teal/70">Have a question first? <a href="https://forms.gle/nKHLWkEJwscu9J486" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-teal underline decoration-amber decoration-2 underline-offset-4 hover:text-amber-700">Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" /></a></p>
            </Reveal>
          </div>
        </section>
      ) : (
        <section id="interest-form" className="bg-white/60" aria-labelledby="form-title">
          <div className="mx-auto max-w-[760px] px-5 py-16 text-center md:px-8">
            <Reveal>
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-teal"><Clock className="h-7 w-7 text-amber" aria-hidden="true" /></span>
              <p className="eyebrow mt-5 text-amber-700">Stay tuned</p>
              <h2 id="form-title" className="mt-3 text-3xl font-bold text-teal md:text-4xl">Sign-ups are opening soon</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-teal/75">We would love to hear from:</p>
              <ul className="mx-auto mt-6 flex max-w-md flex-col gap-3 text-left">
                {['Learners', 'Partners', 'Collaborators', 'Sponsors', 'Anyone who wants to connect'].map((item) => (
                  <li key={item} className="flex items-center gap-3 rounded-xl bg-white px-5 py-3 text-teal shadow-sm">
                    <Check className="h-5 w-5 flex-shrink-0 text-leaf" aria-hidden="true" />
                    <span className="font-semibold">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="https://forms.gle/nKHLWkEJwscu9J486" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3 font-semibold text-cream shadow-md transition-colors hover:bg-teal/90">
                <Mail className="h-5 w-5" aria-hidden="true" /> Contact us
              </a>
            </Reveal>
          </div>
        </section>
      )}
    </>
  )
}
