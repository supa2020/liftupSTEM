import Link from 'next/link'
import { ArrowRight, GraduationCap, Coffee, Check, BookOpen, HandHeart, Target, Users, Laptop, Award } from 'lucide-react'
import { categories } from '@/lib/content'
import { Reveal } from '@/components/site/reveal'
import { CategoryIcon } from '@/components/site/badges'
import { ConstellationFigure } from '@/components/site/hero-constellation'
import { DotGlobeLazy } from '@/components/site/dot-globe-lazy'

const IMPACT = [
  { Icon: Users, stat: '200+', label: 'students taught & mentored', text: 'Hands-on robotics, coding and badge sessions for kids of many ages.' },
  { Icon: Laptop, stat: '30+', label: 'coding sessions & community events', text: 'Beginner-friendly workshops, booths and give-back projects.' },
  { Icon: Award, stat: 'National', label: 'STEM event recognition', text: 'Honored at national student STEM events for clear, inclusive projects.' },
]

const AUDIENCES = [
  {
    Icon: GraduationCap,
    title: 'Students',
    text: 'Whether or not your school offers STEM programs, you can dig into real topics alongside people your age, then share what you discover with others.',
    points: ['Clear explainers written by students', 'Simple activities you can try', 'Chances to write, review and teach'],
  },
  {
    Icon: Coffee,
    title: 'Adults new to STEM',
    text: 'Parents, grandparents and anyone who never felt like a "science person" are welcome. No background needed and no question is too basic.',
    points: ['Everyday words, no jargon', 'Short reads at your own pace', 'Topics that matter in daily life'],
  },
]

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden bg-cream">
        <div className="relative mx-auto grid w-full max-w-[1200px] items-center gap-12 px-5 py-16 md:px-8 lg:grid-cols-[1.1fr_1fr]">
          <Reveal>
            <p className="eyebrow text-amber-700">A student-led initiative from Texas</p>
            <h1 className="mt-5 text-5xl font-bold leading-[1.02] text-teal sm:text-6xl lg:text-7xl">
              Curiosity can <br className="hidden sm:block" />create <span className="relative whitespace-nowrap">change<span className="text-amber">.</span></span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-teal/75 md:text-xl">
              Science, technology and health made clear and exciting, so curious students and adults can turn ideas into real-world change.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/learn" className="group inline-flex items-center gap-2 rounded-lg bg-teal px-7 py-4 text-base font-semibold text-cream shadow-lg transition hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-xl">
                <BookOpen className="h-5 w-5" aria-hidden="true" /> Start Learning
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <Link href="/get-involved" className="inline-flex items-center gap-2 rounded-lg border-2 border-teal bg-cream/60 px-7 py-4 text-base font-semibold text-teal transition hover:-translate-y-0.5 hover:bg-teal hover:text-cream">
                <HandHeart className="h-5 w-5" aria-hidden="true" /> Get Involved
              </Link>
              <a href="#impact" className="inline-flex items-center gap-2 rounded-lg px-4 py-4 text-base font-semibold text-teal/80 underline-offset-4 transition hover:text-teal hover:underline">
                See our impact
                <ArrowRight className="h-4 w-4 rotate-90" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
          <div className="mx-auto w-full max-w-[520px]">
            <ConstellationFigure />
          </div>
        </div>
      </section>

      {/* STATUS STRIP */}
      <div className="bg-teal">
        <p className="eyebrow mx-auto max-w-[1200px] px-5 py-3.5 text-center text-amber md:px-8">
          Youth-led · Problem solving · Giving back
        </p>
      </div>

      {/* MISSION & IMPACT */}
      <section id="mission" className="scroll-mt-24 bg-cream py-20 md:py-28" aria-labelledby="mission-impact">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-teal"><Target className="h-7 w-7 text-amber" aria-hidden="true" /></span>
              <p className="eyebrow mt-5 text-amber-700">Our mission</p>
              <h2 id="mission-impact" className="mt-3 text-3xl font-bold text-teal md:text-4xl">Make STEM clear, friendly and open to everyone.</h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-teal/75">
                We make science, technology and health easy to grasp and exciting to explore, so curious students and
                adults of any background can understand the ideas shaping their world and feel ready to solve problems with them.
              </p>
            </Reveal>
          </div>

          <div id="impact" className="scroll-mt-24" aria-hidden="true" />
          <Reveal delay={0.1}>
            <p className="mt-14 text-center eyebrow text-amber-700">Rooted in giving back</p>
            <p className="mx-auto mt-2 max-w-2xl text-center text-teal/70">
              LiftUp grew out of years of teaching, mentoring and serving the community. A few highlights from that work:
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {IMPACT.map((m, i) => (
              <Reveal key={m.label} delay={0.15 + i * 0.1} className="h-full">
                <div className="lift-card flex h-full flex-col items-center rounded-xl bg-white p-8 text-center shadow-sm">
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-50"><m.Icon className="h-7 w-7 text-amber-700" aria-hidden="true" /></span>
                  <p className="mt-5 text-4xl font-bold text-teal">{m.stat}</p>
                  <p className="mt-1 text-[15px] font-semibold text-teal">{m.label}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-teal/70">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-8 max-w-2xl text-center text-[14px] text-teal/55">
              Figures reflect the founder&apos;s past STEM and community work before starting LiftUp.
            </p>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE EXPLORE */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <Reveal>
            <p className="eyebrow text-amber-700">What we explore</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold text-teal md:text-5xl">Three subjects that shape everyday life.</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {categories.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.1}>
                <Link href={`/learn?category=${c.id}`} className="lift-card group flex h-full flex-col rounded-xl bg-cream p-8 shadow-sm">
                  <span className="flex h-14 w-14 items-center justify-center rounded-xl text-white shadow-md" style={{ backgroundColor: c.color }}>
                    <CategoryIcon icon={c.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold text-teal"><span className="title-underline">{c.label}</span></h3>
                  <p className="mt-3 flex-1 text-teal/75">{c.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold" style={{ color: c.color }}>
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IS THIS FOR */}
      <section className="relative overflow-hidden bg-teal py-20 text-cream md:py-28">
        <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-amber/15 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto max-w-[1200px] px-5 md:px-8">
          <Reveal>
            <p className="eyebrow text-amber">Who is this for?</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-5xl">Anyone who has ever wondered how things work.</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {AUDIENCES.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.12}>
                <div className="h-full rounded-xl bg-white/[0.06] p-8 ring-1 ring-white/10 transition hover:bg-white/[0.1]">
                  <a.Icon className="h-10 w-10 text-amber" aria-hidden="true" />
                  <h3 className="mt-5 text-2xl font-bold">{a.title}</h3>
                  <p className="mt-3 text-cream/80">{a.text}</p>
                  <ul className="mt-6 space-y-3">
                    {a.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-cream/90">
                        <Check className="mt-1 h-5 w-5 shrink-0 text-amber" aria-hidden="true" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ROOTED IN TEXAS */}
      <section className="dot-grid bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-amber-700">Where it begins</p>
            <h2 className="mt-3 text-3xl font-bold text-teal md:text-5xl">Rooted in Texas. Curious about the world.</h2>
            <p className="mt-5 max-w-lg text-lg text-teal/75">
              LiftUp STEM starts with students in Texas. The dashed lines are a hope, not a fact: places where clear,
              friendly science explanations might one day be useful. Give the globe a spin.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <DotGlobeLazy />
          </Reveal>
        </div>
      </section>

      {/* STAY TUNED */}
      <section className="bg-white py-16 md:py-20">
        <Reveal className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="rounded-2xl bg-amber-50 p-8 text-center shadow-sm md:p-12">
            <p className="eyebrow text-amber-700">Stay tuned</p>
            <h2 className="mt-3 text-2xl font-bold text-teal md:text-3xl">New explainers are on the way.</h2>
            <p className="mx-auto mt-3 max-w-xl text-teal/75">
              Clear, hands-on explainers and activities are on the way. Check back shortly.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  )
}
