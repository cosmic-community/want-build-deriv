'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useAuth } from '@/context/AuthContext'

export default function Header() {
  const { user, loading } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <span className="text-2xl">🤖</span>
          <span className="gradient-text font-mono tracking-tight">NEXUS.AI</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
          <Link href="/bots" className="hover:text-primary transition-colors">Trading Bots</Link>
          <Link href="/signals" className="hover:text-primary transition-colors">Signals</Link>
          <Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link>
          {user && (
            <Link href="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link>
          )}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {!loading && user ? (
            <Link
              href="/dashboard"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Dashboard
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          className="md:hidden text-foreground/80 hover:text-primary"
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border glass px-4 py-4 space-y-3">
          <Link href="/bots" onClick={() => setMenuOpen(false)} className="block text-sm font-medium hover:text-primary">Trading Bots</Link>
          <Link href="/signals" onClick={() => setMenuOpen(false)} className="block text-sm font-medium hover:text-primary">Signals</Link>
          <Link href="/pricing" onClick={() => setMenuOpen(false)} className="block text-sm font-medium hover:text-primary">Pricing</Link>
          {user ? (
            <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="block rounded-lg bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground">Dashboard</Link>
          ) : (
            <div className="flex gap-3 pt-2">
              <Link href="/login" onClick={() => setMenuOpen(false)} className="flex-1 rounded-lg border border-border py-2 text-center text-sm font-semibold">Login</Link>
              <Link href="/signup" onClick={() => setMenuOpen(false)} className="flex-1 rounded-lg bg-primary py-2 text-center text-sm font-semibold text-primary-foreground">Sign Up</Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}