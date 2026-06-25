import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 bg-grid-pattern [background-size:24px_24px] opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border glass px-4 py-1.5 text-xs font-medium text-foreground/70 mb-6">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          AI-Powered Deriv Trading Platform
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
          <span className="font-mono gradient-text">NEXUS.AI</span> — Let AI{' '}
          <span className="gradient-text">Trade the Markets</span> for You
        </h1>
        <p className="mt-6 text-lg text-foreground/60 max-w-2xl mx-auto">
          Connect your Deriv account, deploy intelligent bots, and watch a live engine
          scan markets 24/7 — executing trades with real-time RSI &amp; EMA analysis.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/signup"
            className="rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity animate-pulse-ring"
          >
            Start Trading Free
          </Link>
          <Link
            href="/bots"
            className="rounded-lg border border-border glass px-6 py-3 text-sm font-semibold hover:border-primary/50 transition-colors"
          >
            Explore Trading Bots
          </Link>
        </div>
        <p className="mt-6 text-xs text-foreground/40">
          No credit card required • Simulator mode included • Upgrade anytime
        </p>
      </div>
    </section>
  )
}