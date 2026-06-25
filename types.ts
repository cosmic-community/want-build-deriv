// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface CosmicImage {
  url: string;
  imgix_url: string;
}

export type MarketType = string;
export type RiskLevel = string;
export type Direction = string;
export type SignalStatus = string;

// Trading Bot
export interface TradingBot extends CosmicObject {
  type: 'trading-bots';
  metadata: {
    name?: string;
    tagline?: string;
    description?: string;
    market_type?: MarketType;
    strategy?: string;
    win_rate?: number;
    risk_level?: RiskLevel;
    min_deposit?: number;
    active?: boolean;
    bot_image?: CosmicImage;
  };
}

// Trade Signal
export interface TradeSignal extends CosmicObject {
  type: 'trade-signals';
  metadata: {
    title?: string;
    bot?: TradingBot;
    asset?: string;
    direction?: Direction;
    entry_price?: number;
    exit_price?: number;
    profit_loss?: number;
    status?: SignalStatus;
    ai_analysis?: string;
    trade_time?: string;
  };
}

// Pricing Plan
export interface PricingPlan extends CosmicObject {
  type: 'pricing-plans';
  metadata: {
    plan_name?: string;
    price?: number;
    billing_cycle?: string;
    features?: string;
    max_bots?: number;
    popular?: boolean;
    description?: string;
  };
}

// API response
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isTradingBot(obj: CosmicObject): obj is TradingBot {
  return obj.type === 'trading-bots';
}

export function isTradeSignal(obj: CosmicObject): obj is TradeSignal {
  return obj.type === 'trade-signals';
}

export function isPricingPlan(obj: CosmicObject): obj is PricingPlan {
  return obj.type === 'pricing-plans';
}