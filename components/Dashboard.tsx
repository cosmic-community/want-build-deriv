'use client'

import { useState, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { useTradingEngine } from '@/hooks/useTradingEngine'
import type { RiskSettings, EngineTrade, PlanTier } from '@/types'
import TickChart from '@/components/TickChart'
import StatCard from '@/components/StatCard'
import ExecutionLedger from '@/components/ExecutionLedger'
import DerivSettingsPanel from '@/components/DerivSettingsPanel'
import RiskControls from '@/components/RiskControls'

const PLAN_LABELS: Record<PlanTier, string> = {
  starter: 'Starter',
  pro: 'Pro',
  elite: 'Elite',
}

export default function Dashboard() {
  const router = useRouter()
  const { user, loading } = useAuth()
  const { notify } = useToast()

  const [risk, setRisk] = useState<RiskSettings>({
    stakeAmount: 1,
    stopLoss: 50,
    takeProfit: 100,
    martingaleMultiplier: user?.plan === 'elite' ? 2 : 1,
    asset: 'Volatility 100 (1S) Index',
  })

  const hasToken = Boolean(user?.derivToken)

  const handleTradeResult = useCallback(
    (trade: EngineTrade) => {
      notify(
        trade.outcome === 'won' ? 'success' : 'error',
        `${trade.direction} ${trade.asset} — ${
          trade.outcome === 'won' ? 'Won' : 'Lost'
        } ${trade.payout >= 0 ? '+' : ''}$${trade.payout.toFixed(2)}`
      )
    },
    [notify]
  )

  const engine = useTradingEngine(risk, hasToken, handleTradeResult)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [loading, user, router])

  if (loading || !user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-foreground/50">Loading dashboard…</div>
      </div>
    )
  }

  const winRate =
    engine.stats.totalTrades > 0
      ? Math.round((engine.stats.wins / engine.stats.totalTrades) * 100)
      : 0

  const handleToggle = () => {
    if (engine.running) {
      engine.stopEngine()
      notify('info', 'Trading engine stopped.')
    } else {
      engine.startEngine()
      notify(
        'info',
        hasToken
          ? 'Engine started — connecting to live Deriv feed…'
          : 'Engine started in simulator mode.'
      )
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold">
            Welcome, <span className="gradient-text">{user.name}</span>
          </h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
              {PLAN_LABELS[user.plan]} Plan
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                engine.connected
                  ? 'bg-emerald-500/15 text-emerald-400'
                  : 'bg-foreground/10 text-foreground/50'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  engine.connected ? 'bg-emerald-400 animate-pulse' : 'bg-foreground/40'
                }`}
              />
              {engine.connected
                ? `${engine.mode === 'live' ? 'Live' : 'Simulator'} • Connected`
                : 'Idle'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/profile"
            className="rounded-lg border border-border px-4 py-2.5 text-sm font-semibold hover:border-primary/50 transition-colors"
          >
            Profile
          </Link>
          <button
            onClick={handleToggle}
            className={`rounded-lg px-6 py-2.5 text-sm font-bold transition-all ${
              engine.running
                ? 'bg-rose-500 text-white hover:opacity-90'
                : 'bg-primary text-primary-foreground hover:opacity-90 animate-pulse-ring'
            }`}
          >
            {engine.running ? '■ Stop Engine' : '▶ Start Engine'}
          </button>
        </div>
      </div>

      {/* Telemetry */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Profit"
          value={`${engine.stats.totalProfit >= 0 ? '+' : ''}$${engine.stats.totalProfit.toFixed(2)}`}
          accent={engine.stats.totalProfit >= 0 ? 'positive' : 'negative'}
          sub={`${engine.stats.totalTrades} trades`}
        />
        <StatCard
          label="Active Lot Size"
          value={`$${engine.stats.activeLotSize.toFixed(2)}`}
          accent="primary"
          sub={engine.running ? 'Position open' : 'No position'}
        />
        <StatCard
          label="Win / Loss"
          value={`${engine.stats.wins} / ${engine.stats.losses}`}
          accent="neutral"
          sub={`${winRate}% win rate`}
        />
        <StatCard
          label="Current Streak"
          value={`${engine.stats.currentStreak > 0 ? '+' : ''}${engine.stats.currentStreak}`}
          accent={engine.stats.currentStreak >= 0 ? 'positive' : 'negative'}
          sub={engine.stats.currentStreak >= 0 ? 'Winning' : 'Losing'}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Chart + indicators */}
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold">{risk.asset}</h3>
                <p className="text-xs text-foreground/40 font-mono">
                  RSI {engine.rsi.toFixed(1)} • EMA {engine.ema.toFixed(2)}
                </p>
              </div>
              <div className="flex gap-3 text-xs font-mono">
                <span
                  className={`px-2 py-1 rounded ${
                    engine.rsi < 35
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : engine.rsi > 65
                      ? 'bg-rose-500/15 text-rose-400'
                      : 'bg-foreground/10 text-foreground/50'
                  }`}
                >
                  RSI {engine.rsi.toFixed(0)}
                </span>
              </div>
            </div>
            <TickChart ticks={engine.ticks} />
          </div>

          <ExecutionLedger trades={engine.trades} />
        </div>

        {/* Settings sidebar */}
        <div className="space-y-6">
          <DerivSettingsPanel />
          <RiskControls
            risk={risk}
            onChange={setRisk}
            plan={user.plan}
            disabled={engine.running}
          />
          <button
            onClick={() => {
              engine.resetStats()
              notify('info', 'Session statistics reset.')
            }}
            disabled={engine.running}
            className="w-full rounded-lg border border-border py-2.5 text-sm font-semibold hover:border-rose-500/50 hover:text-rose-400 transition-colors disabled:opacity-40"
          >
            Reset Session Stats
          </button>
        </div>
      </div>
    </div>
  )
}