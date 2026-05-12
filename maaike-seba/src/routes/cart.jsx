import { createFileRoute, Link } from '@tanstack/react-router'
import { useCartStore } from '../store/cart'
import { useCartHydrated } from '../hooks/useCartHydrated'
import { Button } from '../components/Button'
import { Trash2, ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/cart')({
  component: CartPage,
})

function CartPage() {
  const { items, removeItem, updateQty, clearCart } = useCartStore()
  const hydrated = useCartHydrated()
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  if (!hydrated) return null

  if (items.length === 0) {
    return (
      <div className="max-w-360 mx-auto px-6 py-32 flex flex-col items-center gap-8 text-center">
        <div className="border border-border p-12">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-4">Cart</p>
          <p className="text-text-muted mb-8">Your cart is empty.</p>
          <Link to="/gallery">
            <Button>Browse Gallery</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-360 mx-auto px-6 py-16">
      <div className="border-b border-border pb-8 mb-12">
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-2">Checkout</p>
        <h1 className="text-3xl font-medium text-text">Your Cart</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Items */}
        <div className="lg:col-span-2 flex flex-col gap-0 border border-border">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={`flex gap-6 p-6 ${idx < items.length - 1 ? 'border-b border-border' : ''}`}
            >
              {/* Thumb */}
              <Link to="/gallery/$id" params={{ id: String(item.id) }} className="shrink-0 w-20 h-20 overflow-hidden">
                <img src={item.thumb} alt={item.title} className="w-full h-full object-cover" />
              </Link>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <Link to="/gallery/$id" params={{ id: String(item.id) }}>
                  <h3 className="text-sm font-medium text-text hover:text-accent transition-colors truncate">
                    {item.title}
                  </h3>
                </Link>
                <p className="font-mono text-[10px] uppercase text-text-dim mt-0.5">{item.artist}</p>
                <p className="font-mono text-[10px] uppercase text-text-dim">{item.edition}</p>
              </div>

              {/* Qty + price */}
              <div className="flex flex-col items-end gap-3">
                <p className="font-mono text-sm text-accent">€ {(item.price * item.qty).toLocaleString()}</p>

                <div className="flex items-center border border-border">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    className="w-8 h-8 font-mono text-text-muted hover:text-text hover:bg-surface-2 transition-colors flex items-center justify-center"
                  >
                    −
                  </button>
                  <span className="w-8 h-8 font-mono text-[10px] text-text flex items-center justify-center border-x border-border">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="w-8 h-8 font-mono text-text-muted hover:text-text hover:bg-surface-2 transition-colors flex items-center justify-center"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeItem(item.id)}
                  className="text-text-dim hover:text-error transition-colors"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="flex flex-col gap-6">
          <div className="border border-border p-6 flex flex-col gap-4">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-dim">Order Summary</p>

            <div className="flex flex-col gap-3">
              {items.map((i) => (
                <div key={i.id} className="flex justify-between gap-4">
                  <span className="text-xs text-text-muted truncate">{i.title} × {i.qty}</span>
                  <span className="font-mono text-xs text-text shrink-0">€ {(i.price * i.qty).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-border pt-4 flex justify-between items-center">
              <span className="font-mono text-[10px] uppercase text-text-muted">Total</span>
              <span className="font-mono text-lg text-accent">€ {total.toLocaleString()}</span>
            </div>

            <p className="font-mono text-[9px] text-text-dim">Shipping & taxes calculated at checkout.</p>
          </div>

          <Link to="/checkout">
            <Button size="lg" className="w-full justify-between">
              Proceed to Checkout <ArrowRight size={14} />
            </Button>
          </Link>

          <button
            onClick={clearCart}
            className="font-mono text-[10px] uppercase tracking-widest text-text-dim hover:text-text-muted transition-colors text-center"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  )
}
