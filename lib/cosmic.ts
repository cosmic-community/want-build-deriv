import { createBucketClient } from '@cosmicjs/sdk'
import type { TradingBot, TradeSignal, PricingPlan } from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Simple error helper for Cosmic SDK
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

// Safely render metadata values that may be objects
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value)
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

export async function getTradingBots(): Promise<TradingBot[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'trading-bots' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.objects as TradingBot[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch trading bots')
  }
}

export async function getTradingBot(slug: string): Promise<TradingBot | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'trading-bots', slug })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    return response.object as TradingBot
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch trading bot')
  }
}

export async function getTradeSignals(): Promise<TradeSignal[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'trade-signals' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const signals = response.objects as TradeSignal[]
    return signals.sort((a, b) => {
      const dateA = new Date(a.metadata?.trade_time || a.created_at).getTime()
      const dateB = new Date(b.metadata?.trade_time || b.created_at).getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch trade signals')
  }
}

export async function getPricingPlans(): Promise<PricingPlan[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'pricing-plans' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    const plans = response.objects as PricingPlan[]
    return plans.sort((a, b) => {
      const priceA = a.metadata?.price ?? 0
      const priceB = b.metadata?.price ?? 0
      return priceA - priceB
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch pricing plans')
  }
}