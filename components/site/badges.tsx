import { Bot, HeartPulse, Users, Lightbulb, Compass, Hammer } from 'lucide-react'
import type { Status } from '@/lib/content'
import { getCategory } from '@/lib/content'

const STATUS_STYLE: Record<Status, { cls: string; Icon: typeof Lightbulb }> = {
  Idea: { cls: 'bg-leaf-50 text-leaf ring-leaf/30', Icon: Lightbulb },
  Exploring: { cls: 'bg-amber-50 text-amber-700 ring-amber/50', Icon: Compass },
  'In Development': { cls: 'bg-teal text-cream ring-teal', Icon: Hammer },
}

export function StatusBadge({ status }: { status?: Status }) {
  const s = STATUS_STYLE[status ?? 'Idea'] ?? STATUS_STYLE.Idea
  const Icon = s.Icon
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-semibold ring-1 ${s.cls}`}>
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      {status ?? 'Idea'}
    </span>
  )
}

export function CategoryIcon({ icon, className }: { icon?: string; className?: string }) {
  if (icon === 'bot') return <Bot className={className} aria-hidden="true" />
  if (icon === 'heart-pulse') return <HeartPulse className={className} aria-hidden="true" />
  return <Users className={className} aria-hidden="true" />
}

export function CategoryTag({ id }: { id?: string }) {
  const c = getCategory(id)
  if (!c) return null
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-semibold" style={{ color: c.color }}>
      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: c.color }} aria-hidden="true" />
      {c.label}
    </span>
  )
}

export function StatusLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[15px] text-teal/75">
      <span className="flex items-center gap-2"><StatusBadge status="Idea" /> just a thought so far</span>
      <span className="flex items-center gap-2"><StatusBadge status="Exploring" /> planning and testing</span>
      <span className="flex items-center gap-2"><StatusBadge status="In Development" /> being built now</span>
    </div>
  )
}
