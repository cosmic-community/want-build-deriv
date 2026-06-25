import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2 font-bold text-lg mb-3">
            <span className="text-2xl">🤖</span>
            <span className="gradient-text">Want Build Deriv</span>
          </div>
          <p className="text-sm text-foreground/60 max-w-xs">
            AI-powered trading bots that analyze markets and trade for you on Deriv.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-foreground/70">Platform</h4>
          <ul className="space-y-2 text-sm text-foreground/60">
            <li><Link href="/bots" className="hover:text-primary">Trading Bots</Link></li>
            <li><Link href="/signals" className="hover:text-primary">Trade Signals</Link></li>
            <li><Link href="/pricing" className="hover:text-primary">Pricing</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wide text-foreground/70">Disclaimer</h4>
          <p className="text-xs text-foreground/50 leading-relaxed">
            Trading involves risk. Past performance does not guarantee future results.
            This platform is for educational and demonstration purposes.
          </p>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-foreground/40">
        © {new Date().getFullYear()} Want Build Deriv. All rights reserved.
      </div>
    </footer>
  )
}