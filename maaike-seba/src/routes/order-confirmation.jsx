import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { CheckCircle } from 'lucide-react'
import { useOrderStore } from '../store/order'

export const Route = createFileRoute('/order-confirmation')({
  component: OrderConfirmationPage,
})

function OrderConfirmationPage() {
  const [ref] = useState(() => `MS-${Date.now().toString(36).toUpperCase()}`)
  const navigate = useNavigate()

  // Read the guard flag once at mount via lazy initializer (runs only once, not
  // on StrictMode re-mounts after the first). We intentionally do NOT reset the
  // flag after reading it — the store is non-persisted so it clears on refresh,
  // and resetting it caused a React 18 StrictMode double-mount bug where the
  // second mount always saw `false` and redirected to /gallery.
  const [allowed] = useState(() => useOrderStore.getState().pendingConfirmation)

  useEffect(() => {
    if (!allowed) {
      navigate({ to: '/gallery' })
    }
  }, [allowed, navigate])
  // `allowed` is frozen (useState with no setter called after init), so this
  // effect only ever runs once at mount. `navigate` is a stable reference from
  // TanStack Router. Both are listed so exhaustive-deps is fully satisfied
  // without suppression.

  if (!allowed) return null

  return (
    <div className="max-w-360 mx-auto px-6 py-32 flex flex-col items-center text-center gap-10">
      <div className="border border-border p-12 md:p-16 max-w-xl w-full flex flex-col items-center gap-8">
        {/* Icon */}
        <div className="w-16 h-16 border border-success/40 flex items-center justify-center">
          <CheckCircle size={28} className="text-success" />
        </div>

        {/* Title */}
        <div>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-3">
            Order Confirmed
          </p>
          <h1 className="text-2xl font-medium text-text">Thank You</h1>
          <p className="text-text-muted text-sm mt-3 leading-relaxed">
            Your order has been received. A confirmation email will be sent shortly.
          </p>
        </div>

        {/* Order ref */}
        <div className="w-full border border-border bg-surface p-4">
          <p className="font-mono text-[9px] uppercase tracking-widest text-text-dim mb-1">Order Reference</p>
          <p className="font-mono text-lg tracking-[0.15em] text-accent">{ref}</p>
        </div>

        {/* Terminal lines */}
        <div className="w-full text-left bg-[#0d0d0d] border border-surface-2 p-4">
          {[
            '> PAYMENT AUTHORIZED',
            '> ORDER REGISTERED IN SYSTEM',
            '> ARTWORK RESERVED',
            '> CONFIRMATION EMAIL QUEUED',
            '> PROCESS COMPLETE ✓',
          ].map((line, i) => (
            <p
              key={i}
              className="font-mono text-[10px] text-accent opacity-80 fade-up"
              style={{ animationDelay: `${i * 0.15}s`, animationFillMode: 'both' }}
            >
              {line}
            </p>
          ))}
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 w-full">
          <Link to="/gallery" className="flex-1">
            <button className="w-full border border-border text-text-muted hover:text-text hover:border-border-bright font-mono text-[11px] uppercase tracking-widest py-3 transition-colors">
              Back to Gallery
            </button>
          </Link>
          <Link to="/" className="flex-1">
            <button className="w-full bg-pink text-white font-mono text-[11px] uppercase tracking-widest py-3 hover:bg-[#ff2d9f] transition-colors">
              Return Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}
