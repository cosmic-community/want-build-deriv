'use client'

interface StatCardProps {
  label: string
  value: string
  sub?: string
  accent?: 'primary' | 'positive' | 'negative' | 'neutral'
}

export default function StatCard({ label, value, sub, accent = 'neutral' }: StatCardProps) {
  const accentClass =
    accent === 'positive'
      ? 'text-emerald-400'
      : accent === 'negative'
      ? 'text-rose-400'
      : accent === 'primary'
      ? 'text-primary'
      : 'text-foreground'

  return (
    <div className="rounded-2xl glass-strong p-5">
      <div className="text-[11px] uppercase tracking-widest text-foreground/40 mb-2">{label}</div>
      <div className={`text-2xl md:text-3xl font-extrabold font-mono ${accentClass}`}>{value}</div>
      {sub && <div className="text-xs text-foreground/50 mt-1">{sub}</div>}
    </div>
  )
}