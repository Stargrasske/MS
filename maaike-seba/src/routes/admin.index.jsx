import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useAdminStore } from '../store/admin'
import { useState, useEffect } from 'react'
import { Input } from '../components/Input'
import { Button } from '../components/Button'

export const Route = createFileRoute('/admin/')({
  component: AdminLoginPage,
})

function AdminLoginPage() {
  const { isAuthenticated, login } = useAdminStore()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [lockUntil, setLockUntil] = useState(null)

  useEffect(() => {
    if (isAuthenticated) navigate({ to: '/admin/dashboard' })
  }, [isAuthenticated, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Brute-force lockout: 5 failed attempts → 30 s cooldown
    if (lockUntil && Date.now() < lockUntil) {
      const remaining = Math.ceil((lockUntil - Date.now()) / 1000)
      setError(`Too many attempts. Try again in ${remaining}s.`)
      return
    }

    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 600))
    const ok = login(password)
    if (ok) {
      setAttempts(0)
      setLockUntil(null)
      navigate({ to: '/admin/dashboard' })
    } else {
      const next = attempts + 1
      setAttempts(next)
      if (next >= 5) {
        setLockUntil(Date.now() + 30_000)
        setAttempts(0)
        setError('Too many failed attempts. Locked for 30 seconds.')
      } else {
        setError(`Invalid credentials (${5 - next} attempt${5 - next === 1 ? '' : 's'} remaining)`)
      }
      setSubmitting(false)
    }
  }

  if (isAuthenticated) return null

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-6 dot-grid">
      <div className="w-full max-w-sm">
        <div className="border border-border bg-[#0d0d0d] p-8 flex flex-col gap-8">
          <div className="text-center border-b border-border pb-6">
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-2">Restricted Area</p>
            <h1 className="font-mono text-lg tracking-widest text-accent">ADMIN LOGIN</h1>
          </div>
          <div className="bg-bg border border-surface-2 p-4">
            <p className="font-mono text-[10px] text-text-muted">{`> AUTH_REQUIRED`}</p>
            <p className="font-mono text-[10px] text-text-muted">{`> ENTER CREDENTIALS`}</p>
            <p className="font-mono text-[10px] text-accent">{`> AWAITING INPUT`}<span className="cursor-blink ml-1">_</span></p>
          </div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="��������"
              error={error}
            />
            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? 'Authenticating...' : 'Access System'}
            </Button>
          </form>
          <p className="font-mono text-[9px] text-text-dim text-center">
            Restricted access — authorised personnel only
          </p>
        </div>
      </div>
    </div>
  )
}
