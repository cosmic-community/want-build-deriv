'use client'

import { createContext, useContext, useEffect, useState, useCallback, ReactNode } from 'react'
import type { SessionUser, PlanTier } from '@/types'
import * as auth from '@/lib/auth'

interface AuthContextValue {
  user: SessionUser | null
  loading: boolean
  signup: (name: string, email: string, password: string) => SessionUser
  login: (email: string, password: string) => SessionUser
  logout: () => void
  updateProfile: (updates: { name?: string; derivToken?: string }) => void
  changePlan: (plan: PlanTier) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SessionUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setUser(auth.getSession())
    setLoading(false)
  }, [])

  const handleSignup = useCallback((name: string, email: string, password: string) => {
    const session = auth.signup(name, email, password)
    setUser(session)
    return session
  }, [])

  const handleLogin = useCallback((email: string, password: string) => {
    const session = auth.login(email, password)
    setUser(session)
    return session
  }, [])

  const handleLogout = useCallback(() => {
    auth.logout()
    setUser(null)
  }, [])

  const updateProfile = useCallback(
    (updates: { name?: string; derivToken?: string }) => {
      if (!user) return
      const updated = auth.updateUser(user.id, updates)
      if (updated) setUser(updated)
    },
    [user]
  )

  const changePlan = useCallback(
    (plan: PlanTier) => {
      if (!user) return
      const updated = auth.changePlan(user.id, plan)
      if (updated) setUser(updated)
    },
    [user]
  )

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signup: handleSignup,
        login: handleLogin,
        logout: handleLogout,
        updateProfile,
        changePlan,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return ctx
}