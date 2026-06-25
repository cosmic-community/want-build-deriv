'use client'

import type { RiskSettings, PlanTier } from '@/types'
import Link from 'next/link'

interface RiskControlsProps {
  risk: RiskSettings
  onChange: (risk: RiskSettings) => void
  plan: PlanTier
  disabled: boolean
}

const ASSETS_BY_PLAN: Record<PlanTier, string[]> = {
  starter: ['Volatility 100 (1S) Index'],
  pro: ['Volatility 100 (1S) Index', 'Volatility 75 Index', 'Boom 1000 Index'],
  elite: [
    'Volatility 100 (1S) Index',
    'Volatility 75 Index',
    'Boom 1000 Index',
    'Crash 1000 Index',
    'Jump 100 Index',
  ],
}

export default function RiskControls({ risk, onChange, plan, disabled }: RiskControlsProps) {
  // Guard against noUncheckedIndexedAccess: ASSETS_BY_PLAN always has all
  // PlanTier keys, but TypeScript can't prove that at compile time.
  const assets = ASSETS_BY_PLAN[plan] ?? ['Volatility 100 (1S) Index']
  const isElite = plan === 'elite'
  const isPaid = plan !== 'starter'

  const update = (patch: Partial<RiskSettings>) => onChange({ ...risk, ...patch })

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <h3 className="font-bold mb-4">Risk Parameters</h3>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-foreground/60 mb-1.5">Asset</label>
          <select
            value={risk.asset}
            onChange={(e) => update({ asset: e.target.value })}
            disabled={disabled}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:border-primary focus:outline-none disabled:opacity-50"
          >
            {assets.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
          {!isPaid && (
            <p className="text-[11px] text-foreground/40 mt-1">
              <Link href="/pricing" className="text-primary hover:underline">
                Upgrade
              </Link>{' '}
              to unlock more assets.
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-foreground/60 mb-1.5">
            Stake ($) — {risk.stakeAmount}
          </label>
          <input
            type="range"
            min={1}
            max={isPaid ? 100 : 10}
            step={1}
            value={risk.stakeAmount}
            onChange={(e) => update({ stakeAmount: Number(e.target.value) })}
            disabled={disabled}
            className="w-full accent-primary disabled:opacity-50"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-foreground/60 mb-1.5">
              Stop Loss ($)
            </label>
            <input
              type="number"
              min={1}
              value={risk.stopLoss}
              onChange={(e) => update({ stopLoss: Number(e.target.value) })}
              disabled={disabled}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-mono focus:border-primary focus:outline-none disabled:opacity-50"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-foreground/60 mb-1.5">
              Take Profit ($)
            </label>
            <input
              type="number"
              min={1}
              value={risk.takeProfit}
              onChange={(e) => update({ takeProfit: Number(e.target.value) })}
              disabled={disabled}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-mono focus:border-primary focus:outline-none disabled:opacity-50"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-foreground/60 mb-1.5">
            Martingale Multiplier — {risk.martingaleMultiplier}x
            {!isElite && <span className="text-foreground/30"> (Elite only)</span>}
          </label>
          <input
            type="range"
            min={1}
            max={3}
            step={0.5}
            value={risk.martingaleMultiplier}
            onChange={(e) => update({ martingaleMultiplier: Number(e.target.value) })}
            disabled={disabled || !isElite}
            className="w-full accent-primary disabled:opacity-40"
          />
          {!isElite && (
            <p className="text-[11px] text-foreground/40 mt-1">
              <Link href="/pricing" className="text-primary hover:underline">
                Upgrade to Elite
              </Link>{' '}
              for aggressive Martingale strategies.
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
