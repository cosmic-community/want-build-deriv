'use client'

import { useRef, useEffect } from 'react'
import type { TickPoint } from '@/types'

export default function TickChart({ ticks }: { ticks: TickPoint[] }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    const w = rect.width
    const h = rect.height
    ctx.clearRect(0, 0, w, h)

    if (ticks.length < 2) {
      ctx.fillStyle = 'rgba(255,255,255,0.3)'
      ctx.font = '13px "JetBrains Mono", monospace'
      ctx.textAlign = 'center'
      ctx.fillText('Waiting for tick stream…', w / 2, h / 2)
      return
    }

    const prices = ticks.map((t) => t.price)
    const min = Math.min(...prices)
    const max = Math.max(...prices)
    const range = max - min || 1
    const padding = 16

    const xStep = (w - padding * 2) / (ticks.length - 1)
    const toY = (price: number) =>
      h - padding - ((price - min) / range) * (h - padding * 2)
    const toX = (i: number) => padding + i * xStep

    // Grid lines
    ctx.strokeStyle = 'rgba(255,255,255,0.04)'
    ctx.lineWidth = 1
    for (let i = 0; i <= 4; i++) {
      const y = padding + (i / 4) * (h - padding * 2)
      ctx.beginPath()
      ctx.moveTo(padding, y)
      ctx.lineTo(w - padding, y)
      ctx.stroke()
    }

    const lastPrice = prices[prices.length - 1] as number
    const firstPrice = prices[0] as number
    const isUp = lastPrice >= firstPrice
    const lineColor = isUp ? 'hsl(160, 84%, 50%)' : 'hsl(350, 89%, 60%)'

    // Area fill
    const gradient = ctx.createLinearGradient(0, padding, 0, h)
    gradient.addColorStop(0, isUp ? 'rgba(16,185,129,0.25)' : 'rgba(244,63,94,0.25)')
    gradient.addColorStop(1, 'rgba(0,0,0,0)')

    ctx.beginPath()
    ctx.moveTo(toX(0), toY(firstPrice))
    ticks.forEach((t, i) => ctx.lineTo(toX(i), toY(t.price)))
    ctx.lineTo(toX(ticks.length - 1), h - padding)
    ctx.lineTo(toX(0), h - padding)
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()

    // Price line
    ctx.beginPath()
    ctx.moveTo(toX(0), toY(firstPrice))
    ticks.forEach((t, i) => ctx.lineTo(toX(i), toY(t.price)))
    ctx.strokeStyle = lineColor
    ctx.lineWidth = 2
    ctx.lineJoin = 'round'
    ctx.stroke()

    // Last price dot
    const lastX = toX(ticks.length - 1)
    const lastY = toY(lastPrice)
    ctx.beginPath()
    ctx.arc(lastX, lastY, 4, 0, Math.PI * 2)
    ctx.fillStyle = lineColor
    ctx.fill()
    ctx.beginPath()
    ctx.arc(lastX, lastY, 8, 0, Math.PI * 2)
    ctx.strokeStyle = lineColor
    ctx.globalAlpha = 0.3
    ctx.stroke()
    ctx.globalAlpha = 1

    // Price label
    ctx.fillStyle = lineColor
    ctx.font = 'bold 13px "JetBrains Mono", monospace'
    ctx.textAlign = 'right'
    ctx.fillText(lastPrice.toFixed(3), w - padding, padding + 4)
  }, [ticks])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[280px] rounded-xl"
      style={{ width: '100%', height: '280px' }}
    />
  )
}