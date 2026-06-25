'use client'

import { useState, FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'
import { resetPassword } from '@/lib/auth'

type Mode = 'login' | 'signup' | 'reset'

export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter()
  const { login, signup } = useAuth()
  const { notify } = useToast()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      if (mode === 'signup') {
        signup(name, email, password)
        notify('success', 'Account created! Welcome to NEXUS.AI')
        router.push('/dashboard')
      } else if (mode === 'login') {
        login(email, password)
        notify('success', 'Welcome back!')
        router.push('/dashboard')
      } else {
        resetPassword(email, password)
        notify('success', 'Password reset successfully. Please log in.')
        router.push('/login')
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.'
      notify('error', message)
    } finally {
      setSubmitting(false)
    }
  }

  const titles: Record<Mode, string> = {
    login: 'Welcome back',
    signup: 'Create your account',
    reset: 'Reset password',
  }

  const subtitles: Record<Mode, string> = {
    login: 'Sign in to access your trading dashboard.',
    signup: 'Start automating your trades in seconds.',
    reset: 'Enter your email and a new password.',
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="rounded-2xl glass-strong p-8">
          <div className="text-center mb-8">
            <div className="text-3xl mb-3">🤖</div>
            <h1 className="text-2xl font-extrabold">{titles[mode]}</h1>
            <p className="text-sm text-foreground/60 mt-1">{subtitles[mode]}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-medium text-foreground/60 mb-1.5">Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
                  placeholder="Jane Trader"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-foreground/60 mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground/60 mb-1.5">
                {mode === 'reset' ? 'New Password' : 'Password'}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-primary focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {submitting
                ? 'Please wait…'
                : mode === 'signup'
                ? 'Create Account'
                : mode === 'login'
                ? 'Sign In'
                : 'Reset Password'}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-foreground/60 space-y-2">
            {mode === 'login' && (
              <>
                <p>
                  <Link href="/reset-password" className="text-primary hover:underline">
                    Forgot password?
                  </Link>
                </p>
                <p>
                  Don&apos;t have an account?{' '}
                  <Link href="/signup" className="text-primary hover:underline font-medium">
                    Sign up
                  </Link>
                </p>
              </>
            )}
            {mode === 'signup' && (
              <p>
                Already have an account?{' '}
                <Link href="/login" className="text-primary hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            )}
            {mode === 'reset' && (
              <p>
                Remembered it?{' '}
                <Link href="/login" className="text-primary hover:underline font-medium">
                  Back to login
                </Link>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}