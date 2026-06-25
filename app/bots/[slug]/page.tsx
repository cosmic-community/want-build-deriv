// app/bots/[slug]/page.tsx
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getTradingBot, getTradeSignals, getMetafieldValue } from '@/lib/cosmic'
import RiskBadge from '@/components/RiskBadge'
import SignalCard from '@/components/SignalCard'

export default async function BotDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const bot = await getTradingBot(slug)

  if (!bot) {
    notFound()
  }

  const allSignals = await getTradeSignals()
  const botSignals = allSignals.filter((s) => s.metadata?.bot?.id === bot.id).slice(0, 4)

  const name = getMetafieldValue(bot.metadata?.name) || bot.title
  const tagline = getMetafieldValue(bot.metadata?.tagline)
  const description = getMetafieldValue(bot.metadata?.description)
  const strategy = getMetafieldValue(bot.metadata?.strategy)
  const market = getMetafieldValue(bot.metadata?.market_type)
  const winRate = bot.metadata?.win_rate
  const minDeposit = bot.metadata?.min_deposit
  const image = bot.metadata?.bot_image

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/bots" className="text-sm text-foreground/50 hover:text-primary mb-6 inline-block">
        ← Back to bots
      </Link>

      <div className="grid gap-8 md:grid-cols-2 items-start">
        <div className="overflow-hidden rounded-2xl border border-border bg-card aspect-[16/10]">
          {image ? (
            <img
              src={`${image.imgix_url}?w=1000&h=625&fit=crop&auto=format,compress`}
              alt={name}
              width={500}
              height={312}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-7xl">🤖</div>
          )}
        </div>

        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-extrabold">{name}</h1>
            <RiskBadge risk={bot.metadata?.risk_level} />
          </div>
          {tagline && <p className="text-foreground/60 mb-6">{tagline}</p>}

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="rounded-xl border border-border bg-card p-3 text-center">
              <div className="text-xl font-bold text-primary">
                {typeof winRate === 'number' ? `${winRate}%` : '—'}
              </div>
              <div className="text-[11px] uppercase tracking-wide text-foreground/40">Win Rate</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-3 text-center">
              <div className="text-xl font-bold">{market || '—'}</div>
              <div className="text-[11px] uppercase tracking-wide text-foreground/40">Market</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-3 text-center">
              <div className="text-xl font-bold">
                {typeof minDeposit === 'number' ? `$${minDeposit}` : '—'}
              </div>
              <div className="text-[11px] uppercase tracking-wide text-foreground/40">Min Deposit</div>
            </div>
          </div>

          <Link
            href="/pricing"
            className="inline-block rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Deploy this Bot
          </Link>
        </div>
      </div>

      {(description || strategy) && (
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {description && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-bold text-lg mb-2">About</h2>
              <p className="text-foreground/70 leading-relaxed">{description}</p>
            </div>
          )}
          {strategy && (
            <div className="rounded-2xl border border-border bg-card p-6">
              <h2 className="font-bold text-lg mb-2">Strategy</h2>
              <p className="text-foreground/70 leading-relaxed">{strategy}</p>
            </div>
          )}
        </div>
      )}

      {botSignals.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-6">Recent Signals from {name}</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {botSignals.map((signal) => (
              <SignalCard key={signal.id} signal={signal} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}