'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import type { TickPoint, EngineTrade, EngineStats, RiskSettings } from '@/types'

const DERIV_WS = 'wss://ws.derivws.com/websockets/v3?app_id=1089'
const MAX_TICKS = 120

interface EngineState {
  running: boolean
  connected: boolean
  mode: 'live' | 'simulator'
  ticks: TickPoint[]
  trades: EngineTrade[]
  stats: EngineStats
  rsi: number
  ema: number
}

const initialStats: EngineStats = {
  totalProfit: 0,
  wins: 0,
  losses: 0,
  currentStreak: 0,
  activeLotSize: 0,
  totalTrades: 0,
}

function calcEMA(prices: number[], period: number): number {
  if (prices.length === 0) return 0
  const k = 2 / (period + 1)
  let ema = prices[0] as number
  for (let i = 1; i < prices.length; i++) {
    ema = (prices[i] as number) * k + ema * (1 - k)
  }
  return ema
}

function calcRSI(prices: number[], period = 14): number {
  if (prices.length < period + 1) return 50
  let gains = 0
  let losses = 0
  for (let i = prices.length - period; i < prices.length; i++) {
    const diff = (prices[i] as number) - (prices[i - 1] as number)
    if (diff >= 0) gains += diff
    else losses -= diff
  }
  if (losses === 0) return 100
  const rs = gains / losses
  return 100 - 100 / (1 + rs)
}

export function useTradingEngine(
  riskSettings: RiskSettings,
  hasToken: boolean,
  onTradeResult?: (trade: EngineTrade) => void
) {
  const [state, setState] = useState<EngineState>({
    running: false,
    connected: false,
    mode: hasToken ? 'live' : 'simulator',
    ticks: [],
    trades: [],
    stats: initialStats,
    rsi: 50,
    ema: 0,
  })

  const wsRef = useRef<WebSocket | null>(null)
  const simTimerRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const priceHistoryRef = useRef<number[]>([])
  const lastTradeTickRef = useRef<number>(0)
  const tickCounterRef = useRef<number>(0)
  const settingsRef = useRef<RiskSettings>(riskSettings)
  const currentStakeRef = useRef<number>(riskSettings.stakeAmount)

  useEffect(() => {
    settingsRef.current = riskSettings
  }, [riskSettings])

  const processTick = useCallback(
    (price: number) => {
      tickCounterRef.current += 1
      const history = priceHistoryRef.current
      history.push(price)
      if (history.length > 500) history.shift()

      const rsi = calcRSI(history)
      const ema = calcEMA(history.slice(-20), 20)

      setState((prev) => {
        const newTicks = [...prev.ticks, { time: Date.now(), price }].slice(-MAX_TICKS)
        return { ...prev, ticks: newTicks, rsi, ema }
      })

      // Trade decision logic — gate trades to avoid over-trading
      const ticksSinceTrade = tickCounterRef.current - lastTradeTickRef.current
      if (ticksSinceTrade < 8 || history.length < 20) return

      let direction: 'CALL' | 'PUT' | null = null
      let reason = ''

      if (rsi < 32 && price < ema) {
        direction = 'CALL'
        reason = `RSI oversold (${rsi.toFixed(1)}) below EMA — reversal long`
      } else if (rsi > 68 && price > ema) {
        direction = 'PUT'
        reason = `RSI overbought (${rsi.toFixed(1)}) above EMA — reversal short`
      } else if (price > ema * 1.0002 && rsi > 52 && rsi < 65) {
        direction = 'CALL'
        reason = `Momentum breakout above EMA, RSI ${rsi.toFixed(1)}`
      } else if (price < ema * 0.9998 && rsi < 48 && rsi > 35) {
        direction = 'PUT'
        reason = `Momentum breakdown below EMA, RSI ${rsi.toFixed(1)}`
      }

      if (!direction) return

      lastTradeTickRef.current = tickCounterRef.current
      const settings = settingsRef.current
      const stake = currentStakeRef.current
      const entryPrice = price

      const tradeId = `trd_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`

      setState((prev) => ({
        ...prev,
        stats: { ...prev.stats, activeLotSize: stake },
      }))

      // Resolve trade after a few ticks (simulated contract duration)
      setTimeout(() => {
        const latest = priceHistoryRef.current[priceHistoryRef.current.length - 1] ?? entryPrice
        const wentUp = latest > entryPrice
        const won = direction === 'CALL' ? wentUp : !wentUp
        const payout = won ? stake * 0.92 : -stake

        const trade: EngineTrade = {
          id: tradeId,
          asset: settings.asset,
          direction: direction as 'CALL' | 'PUT',
          entryPrice: Number(entryPrice.toFixed(4)),
          exitPrice: Number(latest.toFixed(4)),
          stake,
          payout: Number(payout.toFixed(2)),
          outcome: won ? 'won' : 'lost',
          timestamp: Date.now(),
          reason,
        }

        // Martingale: scale stake on loss, reset on win
        if (won) {
          currentStakeRef.current = settings.stakeAmount
        } else {
          currentStakeRef.current = Number(
            (currentStakeRef.current * Math.max(1, settings.martingaleMultiplier)).toFixed(2)
          )
        }

        setState((prev) => {
          const newProfit = Number((prev.stats.totalProfit + payout).toFixed(2))
          const wins = prev.stats.wins + (won ? 1 : 0)
          const losses = prev.stats.losses + (won ? 0 : 1)
          const streak = won
            ? prev.stats.currentStreak >= 0
              ? prev.stats.currentStreak + 1
              : 1
            : prev.stats.currentStreak <= 0
            ? prev.stats.currentStreak - 1
            : -1

          const newStats: EngineStats = {
            totalProfit: newProfit,
            wins,
            losses,
            currentStreak: streak,
            activeLotSize: 0,
            totalTrades: prev.stats.totalTrades + 1,
          }

          // Risk guards
          const shouldStop =
            newProfit <= -Math.abs(settings.stopLoss) || newProfit >= Math.abs(settings.takeProfit)

          if (shouldStop) {
            queueMicrotask(() => stopEngine())
          }

          return {
            ...prev,
            trades: [trade, ...prev.trades].slice(0, 50),
            stats: newStats,
          }
        })

        if (onTradeResult) onTradeResult(trade)
      }, 1800)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onTradeResult]
  )

  const startSimulator = useCallback(() => {
    let basePrice = 1000 + Math.random() * 200
    priceHistoryRef.current = []
    // seed history
    for (let i = 0; i < 25; i++) {
      basePrice += (Math.random() - 0.5) * 2
      priceHistoryRef.current.push(basePrice)
    }
    simTimerRef.current = setInterval(() => {
      const drift = (Math.random() - 0.5) * 3
      const volatility = (Math.random() - 0.5) * 4
      basePrice = Math.max(1, basePrice + drift + volatility)
      processTick(Number(basePrice.toFixed(3)))
    }, 600)
    setState((prev) => ({ ...prev, connected: true, mode: 'simulator' }))
  }, [processTick])

  const startLive = useCallback(() => {
    try {
      const ws = new WebSocket(DERIV_WS)
      wsRef.current = ws

      ws.onopen = () => {
        setState((prev) => ({ ...prev, connected: true, mode: 'live' }))
        ws.send(JSON.stringify({ ticks: 'R_100', subscribe: 1 }))
      }

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data as string)
          if (data.tick && typeof data.tick.quote === 'number') {
            processTick(data.tick.quote)
          }
        } catch {
          // ignore malformed messages
        }
      }

      ws.onerror = () => {
        // Fallback to simulator on connection error
        setState((prev) => ({ ...prev, mode: 'simulator' }))
        startSimulator()
      }

      ws.onclose = () => {
        setState((prev) => ({ ...prev, connected: false }))
      }
    } catch {
      startSimulator()
    }
  }, [processTick, startSimulator])

  const stopEngine = useCallback(() => {
    if (wsRef.current) {
      try {
        wsRef.current.close()
      } catch {
        // ignore
      }
      wsRef.current = null
    }
    if (simTimerRef.current) {
      clearInterval(simTimerRef.current)
      simTimerRef.current = null
    }
    setState((prev) => ({ ...prev, running: false, connected: false }))
  }, [])

  const startEngine = useCallback(() => {
    currentStakeRef.current = settingsRef.current.stakeAmount
    tickCounterRef.current = 0
    lastTradeTickRef.current = 0
    setState((prev) => ({ ...prev, running: true, ticks: [] }))

    if (hasToken) {
      startLive()
    } else {
      startSimulator()
    }
  }, [hasToken, startLive, startSimulator])

  const resetStats = useCallback(() => {
    setState((prev) => ({ ...prev, trades: [], stats: initialStats }))
    currentStakeRef.current = settingsRef.current.stakeAmount
  }, [])

  useEffect(() => {
    return () => {
      stopEngine()
    }
  }, [stopEngine])

  return {
    ...state,
    startEngine,
    stopEngine,
    resetStats,
  }
}