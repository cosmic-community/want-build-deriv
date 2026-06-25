'use client'

import { useState, useEffect, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import type { PlanTier } from '@/types'

const PLANS: { tier: PlanTier; name: string; price: number }[] = [
  { tier: 'starter', name: 'Starter', price: 0 },
  { tier: 'pro', name: 'Pro', price: 49 },
  { tier: 'elite', name: 'Elite', price: 149 },
]

export default function ProfileView() {
  const router = useRouter()
  const { user, loading, logout, updateProfile, changePlan } = useAuth()
  const { notify } = useToast()
  const [name, setName] = useState('')

  useEffect(() => {
    if (!loading && !user) router.push('/login')
  }, [loading, user, router])

  useEffect(() => {
    setName(user?.name ?? '')
  }, [user?.name])

  if (loading || !user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-foreground/50">
        Loading…
      </div>
    )
  }

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault()
    updateProfile({ name: name.trim() })
    notify('success', 'Profile updated.')
  }

  const handlePlanChange = (tier: PlanTier) => {
    if (tier === user.plan) return
    changePlan(tier)
    const target = PLANS.find((p) => p.tier === tier)
    notify(
      'success',
      `Subscription ${tier === 'starter' ? 'downgraded' : 'upgraded'} to ${target?.name}. Billing simulated.`
    )
  }

  const handleLogout = () => {
    logout()
    notify('info', 'Signed out.')
    router.push('/')
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl md:text-3xl font-extrabold">Account Settings</h1>
        <Link href="/dashboard" className="text-sm text-primary hover:underline">
          ← Dashboard
        </Link>
      </div>

      {/* Profile */}
      <div className="rounded-2xl glass-strong p-6 mb-6">
        <h2 className="font-bold mb-4">Profile</h2>
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-foreground/60 mb-1.5">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-foreground/60 mb-1.5">Email</label>
            <input
              type="email"
              value={user.email}
              disabled
              className="w-full rounded-lg border border-border bg-background/50 px-4 py-2.5 text-sm text-foreground/50"
            />
          </div>
          <button
            type="submit"
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Save Changes
          </button>
        </form>
      </div>

      {/* Subscription */}
      <div className="rounded-2xl border border-border bg-card p-6 mb-6">
        <h2 className="font-bold mb-4">Subscription</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          {PLANS.map((p) => (
            <button
              key={p.tier}
              onClick={() => handlePlanChange(p.tier)}
              className={`rounded-xl border p-4 text-left transition-all ${
                user.plan === p.tier
                  ? 'border-primary bg-primary/10 glow-primary'
                  : 'border-border hover:border-primary/40'
              }`}
            >
              <div className="font-bold">{p.name}</div>
              <div className="text-2xl font-extrabold font-mono mt-1">
                {p.price === 0 ? 'Free' : `$${p.price}`}
              </div>
              {user.plan === p.tier && (
                <div className="text-xs text-primary font-semibold mt-2">✓ Current Plan</div>
              )}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-foreground/40 mt-3">
          💳 Billing is simulated for demonstration. Plan changes apply instantly.
        </p>
      </div>

      {/* Danger zone */}
      <div className="rounded-2xl border border-border bg-card p-6">
        <h2 className="font-bold mb-2">Session</h2>
        <p className="text-sm text-foreground/60 mb-4">Sign out of your account on this device.</p>
        <button
          onClick={handleLogout}
          className="rounded-lg border border-rose-500/40 px-5 py-2.5 text-sm font-semibold text-rose-400 hover:bg-rose-500/10"
        >
          Sign Out
        </button>
      </div>
    </div>
  )
}