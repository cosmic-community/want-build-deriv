import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">🤖</span>
          <span className="gradient-text">Want Build Deriv</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
          <Link href="/bots" className="hover:text-primary transition-colors">Trading Bots</Link>
          <Link href="/signals" className="hover:text-primary transition-colors">Trade Signals</Link>
          <Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
        </nav>
        <Link
          href="/pricing"
          className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Get Started
        </Link>
      </div>
    </header>
  )
}