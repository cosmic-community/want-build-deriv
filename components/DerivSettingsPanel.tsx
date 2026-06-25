'use client'

import { useState, useEffect, FormEvent } from 'react'
import { useAuth } from '@/context/AuthContext'
import { useToast } from '@/context/ToastContext'

export default function DerivSettingsPanel() {
  const { user, updateProfile } = useAuth()
  const { notify } = useToast()
  const [token, setToken] = useState('')
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    setToken(user?.derivToken ?? '')
  }, [user?.derivToken])

  const masked = user?.derivToken
    ? `${user.derivToken.slice(0, 4)}••••••${user.derivToken.slice(-2)}`
    : null

  const handleSave = (e: FormEvent) => {
    e.preventDefault()
    updateProfile({ derivToken: token.trim() })
    notify('success', 'Deriv API token saved securely.')
    setEditing(false)
  }

  const handleRemove = () => {
    updateProfile({ derivToken: '' })
    setToken('')
    notify('info', 'Deriv token removed. Engine will use simulator mode.')
    setEditing(false)
  }

  return (
    <div className="rounded-2xl glass-strong p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold">Deriv Connection</h3>
        <span
          className={`text-xs font-semibold ${
            user?.derivToken ? 'text-emerald-400' : 'text-foreground/40'
          }`}
        >
          {user?.derivToken ? '● Connected' : '○ Simulator'}
        </span>
      </div>

      {!editing && masked ? (
        <div className="space-y-3">
          <div className="rounded-lg border border-border bg-background px-3 py-2.5 font-mono text-sm text-foreground/70">
            {masked}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setEditing(true)}
              className="flex-1 rounded-lg border border-border py-2 text-xs font-semibold hover:border-primary/50"
            >
              Update
            </button>
            <button
              onClick={handleRemove}
              className="flex-1 rounded-lg border border-border py-2 text-xs font-semibold hover:border-rose-500/50 hover:text-rose-400"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSave} className="space-y-3">
          <input
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="Enter Deriv API token"
            className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm font-mono focus:border-primary focus:outline-none"
          />
          <p className="text-[11px] text-foreground/40 leading-relaxed">
            🔒 Your token is stored securely and never shared. Leave empty to use simulator mode.
          </p>
          <div className="flex gap-2">
            <button
              type="submit"
              className="flex-1 rounded-lg bg-primary py-2 text-xs font-bold text-primary-foreground hover:opacity-90"
            >
              Save Token
            </button>
            {masked && (
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-lg border border-border px-4 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  )
}