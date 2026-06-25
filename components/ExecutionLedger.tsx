'use client'

import type { EngineTrade } from '@/types'

export default function ExecutionLedger({ trades }: { trades: EngineTrade[] }) {
  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden">
      <div className="px-5 py-4 border-b border-border flex items-center justify-between">
        <h3 className="font-bold">Execution Ledger</h3>
        <span className="text-xs text-foreground/40 font-mono">{trades.length} trades</span>
      </div>
      <div className="overflow-x-auto scrollbar-thin max-h-[360px] overflow-y-auto">
        {trades.length === 0 ? (
          <div className="p-8 text-center text-sm text-foreground/40">
            No trades executed yet. Start the engine to begin trading.
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="sticky top-0 bg-card">
              <tr className="text-[11px] uppercase tracking-wide text-foreground/40 text-left">
                <th className="px-4 py-2 font-medium">Time</th>
                <th className="px-4 py-2 font-medium">Asset</th>
                <th className="px-4 py-2 font-medium">Dir</th>
                <th className="px-4 py-2 font-medium text-right">Entry</th>
                <th className="px-4 py-2 font-medium text-right">Exit</th>
                <th className="px-4 py-2 font-medium text-right">P/L</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {trades.map((trade) => (
                <tr key={trade.id} className="border-t border-border/50 hover:bg-background/40">
                  <td className="px-4 py-2.5 text-foreground/50 text-xs whitespace-nowrap">
                    {new Date(trade.timestamp).toLocaleTimeString()}
                  </td>
                  <td className="px-4 py-2.5 text-xs">{trade.asset}</td>
                  <td className="px-4 py-2.5">
                    <span
                      className={`text-xs font-bold ${
                        trade.direction === 'CALL' ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {trade.direction === 'CALL' ? '▲' : '▼'} {trade.direction}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-right text-xs">{trade.entryPrice}</td>
                  <td className="px-4 py-2.5 text-right text-xs">
                    {trade.exitPrice ?? '—'}
                  </td>
                  <td
                    className={`px-4 py-2.5 text-right text-xs font-bold ${
                      trade.payout >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {trade.payout >= 0 ? '+' : ''}
                    {trade.payout.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}