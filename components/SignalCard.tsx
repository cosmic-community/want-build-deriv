import type { TradeSignal } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function SignalCard({ signal }: { signal: TradeSignal }) {
  const title = getMetafieldValue(signal.metadata?.title) || signal.title
  const asset = getMetafieldValue(signal.metadata?.asset)
  const direction = getMetafieldValue(signal.metadata?.direction)
  const status = getMetafieldValue(signal.metadata?.status)
  const entry = signal.metadata?.entry_price
  const exit = signal.metadata?.exit_price
  const pl = signal.metadata?.profit_loss
  const analysis = getMetafieldValue(signal.metadata?.ai_analysis)
  const botName = signal.metadata?.bot
    ? getMetafieldValue(signal.metadata.bot.metadata?.name) || signal.metadata.bot.title
    : ''

  const isUp = direction.toLowerCase().includes('buy') || direction.toLowerCase().includes('up') || direction.toLowerCase().includes('call')
  const plPositive = typeof pl === 'number' && pl >= 0

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-bold text-base">{asset || title}</span>
            {direction && (
              <span
                className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-bold ${
                  isUp ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                }`}
              >
                {isUp ? '▲' : '▼'} {direction}
              </span>
            )}
          </div>
          {botName && <p className="text-xs text-foreground/50 mt-1">via {botName}</p>}
        </div>
        {status && (
          <span className="rounded-full bg-foreground/10 px-2.5 py-0.5 text-xs font-medium text-foreground/70">
            {status}
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4 text-center">
        <div className="rounded-lg bg-background p-2">
          <div className="text-[11px] uppercase tracking-wide text-foreground/40">Entry</div>
          <div className="font-semibold text-sm">{typeof entry === 'number' ? entry : '—'}</div>
        </div>
        <div className="rounded-lg bg-background p-2">
          <div className="text-[11px] uppercase tracking-wide text-foreground/40">Exit</div>
          <div className="font-semibold text-sm">{typeof exit === 'number' ? exit : '—'}</div>
        </div>
        <div className="rounded-lg bg-background p-2">
          <div className="text-[11px] uppercase tracking-wide text-foreground/40">P/L</div>
          <div className={`font-semibold text-sm ${plPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
            {typeof pl === 'number' ? `${plPositive ? '+' : ''}${pl}` : '—'}
          </div>
        </div>
      </div>

      {analysis && (
        <div className="rounded-lg border border-border bg-background/50 p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-1">
            <span>✨</span> AI Analysis
          </div>
          <p className="text-sm text-foreground/70 leading-relaxed">{analysis}</p>
        </div>
      )}
    </div>
  )
}