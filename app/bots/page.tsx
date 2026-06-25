import BotCard from '@/components/BotCard'
import { getTradingBots } from '@/lib/cosmic'

export const metadata = {
  title: 'Trading Bots — Want Build Deriv',
  description: 'Browse our AI-powered Deriv trading bots.',
}

export default async function BotsPage() {
  const bots = await getTradingBots()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold">AI Trading Bots</h1>
        <p className="text-foreground/60 mt-3 max-w-2xl mx-auto">
          Each bot scans the market continuously and executes trades using its own strategy.
          Choose the one that matches your risk appetite.
        </p>
      </div>

      {bots.length === 0 ? (
        <p className="text-center text-foreground/50">No trading bots available yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bots.map((bot) => (
            <BotCard key={bot.id} bot={bot} />
          ))}
        </div>
      )}
    </div>
  )
}