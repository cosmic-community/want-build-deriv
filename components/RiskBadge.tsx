import { getMetafieldValue } from '@/lib/cosmic'

export default function RiskBadge({ risk }: { risk?: unknown }) {
  const value = getMetafieldValue(risk)
  if (!value) return null

  const lower = value.toLowerCase()
  let classes = 'bg-foreground/10 text-foreground/70'
  if (lower.includes('low')) classes = 'bg-emerald-500/15 text-emerald-400'
  else if (lower.includes('medium') || lower.includes('moderate')) classes = 'bg-amber-500/15 text-amber-400'
  else if (lower.includes('high')) classes = 'bg-rose-500/15 text-rose-400'

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${classes}`}>
      {value} Risk
    </span>
  )
}