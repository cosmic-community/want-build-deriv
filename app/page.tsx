import Link from 'next/link'
import Hero from '@/components/Hero'
import BotCard from '@/components/BotCard'
import SignalCard from '@/components/SignalCard'
import PricingCard from '@/components/PricingCard'
import { getTradingBots, getTradeSignals, getPricingPlans } from '@/lib/cosmic'

export default async function HomePage() {
  const [bots, signals, plans] = await Promise.all([
    getTradingBots(),
    getTradeSignals(),
    getPricingPlans(),
  ])

  const featuredBots = bots.slice(0, 3)
  const recentSignals = signals.slice(0, 3)

  return (
    <>
      <Hero />

      {/* Stats strip */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-3xl font-extrabold gradient-text">{bots.length}</div>
            <div className="text-xs uppercase tracking-wide text-foreground/50">Active Bots</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold gradient-text">{signals.length}</div>
            <div className="text-xs uppercase tracking-wide text-foreground/50">Trade Signals</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold gradient-text">24/7</div>
            <div className="text-xs uppercase tracking-wide text-foreground/50">Market Scan</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold gradient-text">AI</div>
            <div className="text-xs uppercase tracking-wide text-foreground/50">Powered</div>
          </div>
        </div>
      </section>

      {/* Featured bots */}
      {featuredBots.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold">Featured Trading Bots</h2>
              <p className="text-foreground/60 mt-1">Automated strategies analyzing markets in real time.</p>
            </div>
            <Link href="/bots" className="text-sm font-medium text-primary hover:underline whitespace-nowrap">
              View all →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredBots.map((bot) => (
              <BotCard key={bot.id} bot={bot} />
            ))}
          </div>
        </section>
      )}

      {/* Recent signals */}
      {recentSignals.length > 0 && (
        <section className="border-y border-border bg-card/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold">Latest AI Signals</h2>
                <p className="text-foreground/60 mt-1">Fresh trade analysis straight from our bots.</p>
              </div>
              <Link href="/signals" className="text-sm font-medium text-primary hover:underline whitespace-nowrap">
                View all →
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {recentSignals.map((signal) => (
                <SignalCard key={signal.id} signal={signal} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pricing */}
      {plans.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">Simple, Transparent Pricing</h2>
            <p className="text-foreground/60 mt-2">Choose a plan that fits your trading goals.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto items-start">
            {plans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}