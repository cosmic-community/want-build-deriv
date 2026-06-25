import PricingCard from '@/components/PricingCard'
import { getPricingPlans } from '@/lib/cosmic'

export const metadata = {
  title: 'Pricing — Want Build Deriv',
  description: 'Choose a plan that fits your trading goals.',
}

export default async function PricingPage() {
  const plans = await getPricingPlans()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-14">
        <h1 className="text-3xl md:text-4xl font-extrabold">Pricing Plans</h1>
        <p className="text-foreground/60 mt-3 max-w-2xl mx-auto">
          Flexible plans for every trader. Upgrade anytime to deploy more bots.
        </p>
      </div>

      {plans.length === 0 ? (
        <p className="text-center text-foreground/50">No pricing plans available yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto items-start">
          {plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>
      )}
    </div>
  )
}