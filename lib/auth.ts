import type { User, SessionUser, PlanTier } from '@/types'

const USERS_KEY = 'nexus_users'
const SESSION_KEY = 'nexus_session'

// Lightweight deterministic hash (mockup only — NOT for production security)
function simpleHash(input: string): string {
  let hash = 0
  const salted = `nexus_salt_${input}`
  for (let i = 0; i < salted.length; i++) {
    const char = salted.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash |= 0
  }
  return `h${Math.abs(hash).toString(16)}_${salted.length}`
}

function readUsers(): User[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(USERS_KEY)
    return raw ? (JSON.parse(raw) as User[]) : []
  } catch {
    return []
  }
}

function writeUsers(users: User[]): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function toSession(user: User): SessionUser {
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    plan: user.plan,
    derivToken: user.derivToken,
    createdAt: user.createdAt,
  }
}

export function signup(name: string, email: string, password: string): SessionUser {
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()

  if (users.some((u) => u.email === normalizedEmail)) {
    throw new Error('An account with this email already exists.')
  }
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters.')
  }

  const user: User = {
    id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    email: normalizedEmail,
    name: name.trim() || 'Trader',
    passwordHash: simpleHash(password),
    plan: 'starter',
    createdAt: new Date().toISOString(),
  }

  users.push(user)
  writeUsers(users)
  setSession(toSession(user))
  return toSession(user)
}

export function login(email: string, password: string): SessionUser {
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()
  const user = users.find((u) => u.email === normalizedEmail)

  if (!user || user.passwordHash !== simpleHash(password)) {
    throw new Error('Invalid email or password.')
  }

  setSession(toSession(user))
  return toSession(user)
}

export function resetPassword(email: string, newPassword: string): void {
  const users = readUsers()
  const normalizedEmail = email.trim().toLowerCase()
  const idx = users.findIndex((u) => u.email === normalizedEmail)

  if (idx === -1) {
    throw new Error('No account found with this email.')
  }
  if (newPassword.length < 6) {
    throw new Error('Password must be at least 6 characters.')
  }

  const existing = users[idx]
  if (existing) {
    existing.passwordHash = simpleHash(newPassword)
    users[idx] = existing
    writeUsers(users)
  }
}

export function setSession(session: SessionUser): void {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

export function getSession(): SessionUser | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(SESSION_KEY)
    return raw ? (JSON.parse(raw) as SessionUser) : null
  } catch {
    return null
  }
}

export function logout(): void {
  if (typeof window === 'undefined') return
  window.localStorage.removeItem(SESSION_KEY)
}

export function updateUser(
  id: string,
  updates: Partial<Pick<User, 'name' | 'plan' | 'derivToken'>>
): SessionUser | null {
  const users = readUsers()
  const idx = users.findIndex((u) => u.id === id)
  if (idx === -1) return null

  const existing = users[idx]
  if (!existing) return null

  const updated: User = { ...existing, ...updates }
  users[idx] = updated
  writeUsers(users)

  const session = getSession()
  if (session && session.id === id) {
    const newSession = toSession(updated)
    setSession(newSession)
    return newSession
  }
  return toSession(updated)
}

export function changePlan(id: string, plan: PlanTier): SessionUser | null {
  return updateUser(id, { plan })
}