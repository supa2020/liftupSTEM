'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, LayoutGrid } from 'lucide-react'
import { CategoryIcon, StatusBadge } from '@/components/site/badges'
import { categories, learnItems, type Category, type LearnItem } from '@/lib/content'

function LearnCard({ item }: { item: LearnItem }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      className="h-full"
    >
      <article className="lift-card group flex h-full flex-col rounded-xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-end">
          <StatusBadge status={item?.status} />
        </div>
        <h3 className="mt-3 text-xl font-bold leading-snug text-teal"><span className="title-underline">{item?.title}</span></h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-teal/75">{item?.description}</p>
        {item?.link ? (
          <a href={item.link} className="mt-5 inline-flex items-center gap-1.5 font-semibold text-teal hover:text-amber-700">Read more <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
        ) : (
          <p className="mt-5 text-[13px] font-medium text-teal/50">Full explainer coming soon</p>
        )}
      </article>
    </motion.li>
  )
}

const VALID = ['all', 'ai-robotics', 'health-biomed', 'community-outreach']

export function LearnExplorer() {
  const [active, setActive] = useState<string>('all')

  // Read ?category= in the browser so the page can be served as a static file.
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('category') ?? ''
    if (VALID.includes(c)) setActive(c)
  }, [])

  const choose = (id: string) => {
    setActive(id)
    const url = id === 'all' ? '/learn' : `/learn?category=${id}`
    window.history.replaceState(null, '', url)
  }

  const tabs = [{ id: 'all', label: 'All', icon: '' }, ...(categories ?? []).map((c: Category) => ({ id: c.id, label: c.label, icon: c.icon }))]
  const shownCategories = (categories ?? []).filter((c: Category) => active === 'all' || c.id === active)

  return (
    <section aria-label="Explainers">
      <div className="sticky top-[72px] z-30 border-b border-teal/10 bg-cream/90 backdrop-blur">
        <div className="mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-5 py-3 md:px-8" role="toolbar" aria-label="Filter by category">
          {tabs.map((t) => {
            const on = active === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => choose(t.id)}
                aria-pressed={on}
                className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-[15px] font-semibold transition-colors ${on ? 'bg-teal text-cream shadow-md' : 'bg-white text-teal shadow-sm hover:bg-amber-50'}`}
              >
                {t.icon ? <CategoryIcon icon={t.icon} className="h-4 w-4" /> : <LayoutGrid className="h-4 w-4" aria-hidden="true" />}
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mx-auto max-w-[1200px] space-y-16 px-5 py-14 md:px-8">
        {shownCategories.map((c: Category) => {
          const items = (learnItems ?? []).filter((i: LearnItem) => i?.category === c.id)
          if (items.length === 0) return null
          return (
            <div key={c.id} id={c.id} className="scroll-mt-32">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-white shadow" style={{ backgroundColor: c.color }}>
                  <CategoryIcon icon={c.icon} className="h-6 w-6" />
                </span>
                <h2 className="text-2xl font-bold text-teal md:text-3xl">{c.label}</h2>
              </div>
              <motion.ul layout className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <AnimatePresence mode="popLayout">
                  {items.map((item: LearnItem) => (
                    <LearnCard key={item.title} item={item} />
                  ))}
                </AnimatePresence>
              </motion.ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
