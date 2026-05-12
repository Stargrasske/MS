import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { artworks } from '../data/artworks'

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (artwork) => {
        // Always use the canonical price from the data source, not the caller's value
        const source = artworks.find((a) => a.id === artwork.id)
        if (!source) return
        const trusted = { ...artwork, price: source.price }
        const existing = get().items.find((i) => i.id === trusted.id)
        if (existing) {
          set({ items: get().items.map((i) => i.id === trusted.id ? { ...i, qty: Math.min(i.qty + 1, 99) } : i) })
        } else {
          set({ items: [...get().items, { ...trusted, qty: 1 }] })
        }
      },

      removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),

      updateQty: (id, qty) => {
        if (qty <= 0) { get().removeItem(id); return }
        set({ items: get().items.map((i) => i.id === id ? { ...i, qty: Math.min(qty, 99) } : i) })
      },

      clearCart: () => set({ items: [] }),

      get total() {
        // Always compute total from canonical source prices — prevents
        // localStorage price tampering from affecting the displayed/used total.
        return get().items.reduce((sum, i) => {
          const source = artworks.find((a) => a.id === i.id)
          return sum + (source ? source.price : i.price) * i.qty
        }, 0)
      },

      get count() {
        return get().items.reduce((sum, i) => sum + i.qty, 0)
      },
    }),
    { name: 'maaike-seba-cart' }
  )
)
