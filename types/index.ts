// ===== Cosmic base types =====
export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  bucket?: string
  created_at: string
  modified_at?: string
  status?: string
  thumbnail?: string
  type?: string
  metadata?: Record<string, unknown>
}

// ===== Trading Bots =====
export interface TradingBotMetadata {
  name?: string
  tagline?: string
  description?: string
  market_type?: string
  strategy?: string
  win_rate?: number
  risk_level?: string
  min_deposit?: number
  active?: boolean
  bot_image?: CosmicImage
}

export interface TradingBot extends CosmicObject {
  metadata?: TradingBotMetadata
}

// ===== Trade Signals =====
export interface TradeSignalMetadata {
  title?: string
  bot?: TradingBot
  asset?: string
  direction?: string
  entry_price?: number
  exit_price?: number
  profit_loss?: number
  status?: string
  ai_analysis?: string
  trade_time?: string
}

export interface TradeSignal extends CosmicObject {
  metadata?: TradeSignalMetadata
}

// ===== Pricing Plans =====
export interface PricingPlanMetadata {
  plan_name?: string
  price?: number
  billing_cycle?: string
  features?: string[] | string
  max_bots?: number
  popular?: boolean
  description?: string
}

export interface PricingPlan extends CosmicObject {
  metadata?: PricingPlanMetadata
}

// ===== Cosmic API response =====
export interface CosmicResponse<T> {
  objects: T[]
  total: number
  limit: number
  skip: number
}

// ===== Type guards =====
export function isTradingBot(obj: CosmicObject): obj is TradingBot {
  return obj.type === 'trading-bots'
}

export function isTradeSignal(obj: CosmicObject): obj is TradeSignal {
  return obj.type === 'trade-signals'
}

export function isPricingPlan(obj: CosmicObject): obj is PricingPlan {
  return obj.type === 'pricing-plans'
}

// ===== Auth & Subscription =====
export type PlanTier = 'starter' | 'pro' | 'elite'

export interface User {
  id: string
  email: string
  name: string
  passwordHash: string
  plan: PlanTier
  derivToken?: string
  createdAt: string
}

export interface SessionUser {
  id: string
  email: string
  name: string
  plan: PlanTier
  derivToken?: string
  createdAt: string
}

// ===== Trading Engine =====
export interface RiskSettings {
  stakeAmount: number
  stopLoss: number
  takeProfit: number
  martingaleMultiplier: number
  asset: string
}

export interface TickPoint {
  time: number
  price: number
}

export type TradeOutcome = 'won' | 'lost' | 'open'

export interface EngineTrade {
  id: string
  asset: string
  direction: 'CALL' | 'PUT'
  entryPrice: number
  exitPrice: number | null
  stake: number
  payout: number
  outcome: TradeOutcome
  timestamp: number
  reason: string
}

export interface EngineStats {
  totalProfit: number
  wins: number
  losses: number
  currentStreak: number
  activeLotSize: number
  totalTrades: number
}

export interface ToastMessage {
  id: string
  type: 'success' | 'error' | 'info'
  message: string
}

// ===== Shared primitive aliases =====
export type MarketType = string
export type RiskLevel = string
export type Direction = string
export type SignalStatus = string
