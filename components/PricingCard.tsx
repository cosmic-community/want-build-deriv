import Link from 'next/link'
import type { PricingPlan } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function PricingCard({ plan }: { plan: PricingPlan }) {
  const name = getMetafieldValue(plan.metadata?.plan_name) || plan.title
  const price = plan.metadata?.price
  const cycle = getMetafieldValue(plan.metadata?.billing_cycle)
  const description = getMetafieldValue(plan.metadata?.description)
  const maxBots = plan.metadata?.max_bots
  const popular = plan.metadata?.popular
  const featuresRaw = getMetafieldValue(plan.metadata?.features)
  const features = featuresRaw
    ? featuresRaw.split('\n').map((f) => f.replace(/^[-•*]\s*/, '').trim()).filter(Boolean)
    : []

  return (
    <div
      className={`relative flex flex-col rounded-2xl border p-6 ${
        popular
          ? 'border-primary bg-card shadow-[0_0_40px_-10px_hsl(var(--primary))]'
          : 'border-border bg-card'
      }`}
    >
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
          Most Popular
        </span>
      )}
      <h3 className="font-bold text-xl mb-1">{name}</h3>
      {description && <p className="text-sm text-foreground/60 mb-4">{description}</p>}
      <div className="mb-4">
        <span className="text-4xl font-extrabold">
          {typeof price === 'number' ? `$${price}` : 'Free'}
        </span>
        {cycle && <span className="text-foreground/50 text-sm"> /{cycle}</span>}
      </div>

      <ul className="space-y-2.5 mb-6 flex-1">
        {typeof maxBots === 'number' && (
          <li className="flex items-start gap-2 text-sm">
            <span className="text-primary mt-0.5">✓</span>
            <span>Up to {maxBots} active bots</span>
          </li>
        )}
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm">
            <span className="text-primary mt-0.5">✓</span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href="/bots"
        className={`w-full rounded-lg py-2.5 text-center text-sm font-semibold transition-opacity hover:opacity-90 ${
          popular
            ? 'bg-primary text-primary-foreground'
            : 'border border-border bg-background text-foreground'
        }`}
      >
        Choose {name}
      </Link>
    </div>
  )
}