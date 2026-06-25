import Link from 'next/link'
import type { TradingBot } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import RiskBadge from '@/components/RiskBadge'

export default function BotCard({ bot }: { bot: TradingBot }) {
  const name = getMetafieldValue(bot.metadata?.name) || bot.title
  const tagline = getMetafieldValue(bot.metadata?.tagline)
  const market = getMetafieldValue(bot.metadata?.market_type)
  const winRate = bot.metadata?.win_rate
  const minDeposit = bot.metadata?.min_deposit
  const image = bot.metadata?.bot_image
  const active = bot.metadata?.active

  return (
    <Link
      href={`/bots/${bot.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:border-primary/50 hover:-translate-y-1"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-background">
        {image ? (
          <img
            src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
            alt={name}
            width={400}
            height={225}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl">🤖</div>
        )}
        {active && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/90 px-2.5 py-1 text-xs font-semibold text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" /> Live
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-bold text-lg leading-tight">{name}</h3>
          <RiskBadge risk={bot.metadata?.risk_level} />
        </div>
        {tagline && <p className="text-sm text-foreground/60 mb-4 line-clamp-2">{tagline}</p>}
        <div className="mt-auto grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
          <div>
            <div className="text-lg font-bold text-primary">
              {typeof winRate === 'number' ? `${winRate}%` : '—'}
            </div>
            <div className="text-[11px] uppercase tracking-wide text-foreground/40">Win Rate</div>
          </div>
          <div>
            <div className="text-lg font-bold">{market || '—'}</div>
            <div className="text-[11px] uppercase tracking-wide text-foreground/40">Market</div>
          </div>
          <div>
            <div className="text-lg font-bold">
              {typeof minDeposit === 'number' ? `$${minDeposit}` : '—'}
            </div>
            <div className="text-[11px] uppercase tracking-wide text-foreground/40">Min</div>
          </div>
        </div>
      </div>
    </Link>
  )
}