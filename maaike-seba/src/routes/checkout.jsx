import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useCartStore } from '../store/cart'
import { useOrderStore } from '../store/order'
import { artworks } from '../data/artworks'
import { Input } from '../components/Input'
import { Button } from '../components/Button'
import { useState, useEffect } from 'react'
import { useCartHydrated } from '../hooks/useCartHydrated'

export const Route = createFileRoute('/checkout')({
  component: CheckoutPage,
})

const schema = z.object({
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email address'),
  address: z.string().min(5, 'Required'),
  city: z.string().min(1, 'Required'),
  country: z.string().min(1, 'Required'),
  postcode: z.string().min(1, 'Required'),
  cardNumber: z.string().regex(/^\d{16}$/, 'Enter 16 digits'),
  expiry: z.string().regex(/^\d{2}\/\d{2}$/, 'MM/YY format'),
  cvv: z.string().regex(/^\d{3,4}$/, '3-4 digits'),
})

function CheckoutPage() {
  const { items, clearCart } = useCartStore()
  const hydrated = useCartHydrated()
  // Use canonical prices from source data — never trust stored/prop prices
  const total = items.reduce((sum, i) => {
    const source = artworks.find((a) => a.id === i.id)
    return sum + (source ? source.price : i.price) * i.qty
  }, 0)
  const navigate = useNavigate()
  const setPendingConfirmation = useOrderStore((s) => s.setPendingConfirmation)
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  })

  useEffect(() => {
    // Wait for Zustand to rehydrate from localStorage before checking.
    // In React 18 StrictMode the first render may see items=[] before
    // rehydration completes, which would incorrectly trigger the redirect.
    if (hydrated && items.length === 0 && !submitting) navigate({ to: '/gallery' })
  }, [hydrated, items.length, navigate, submitting])

  const onSubmit = async () => {
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1200))
    setPendingConfirmation(true) // must be set BEFORE clearCart clears items
    clearCart()
    navigate({ to: '/order-confirmation' })
  }

  if (hydrated && items.length === 0 && !submitting) return null

  return (
    <div className="max-w-360 mx-auto px-6 py-16">
      <div className="border-b border-border pb-8 mb-12">
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-2">Step 2 of 2</p>
        <h1 className="text-3xl font-medium text-text">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Form fields */}
        <div className="lg:col-span-2 flex flex-col gap-10">
          {/* Contact */}
          <section>
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-accent mb-6">
              01 — Contact Information
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="First Name" error={errors.firstName?.message} {...register('firstName')} placeholder="Maaike" />
              <Input label="Last Name" error={errors.lastName?.message} {...register('lastName')} placeholder="van Berg" />
              <div className="sm:col-span-2">
                <Input label="Email Address" type="email" error={errors.email?.message} {...register('email')} placeholder="hello@example.com" />
              </div>
            </div>
          </section>

          {/* Shipping */}
          <section>
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-accent mb-6">
              02 — Shipping Address
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Input label="Street Address" error={errors.address?.message} {...register('address')} placeholder="123 Example St" />
              </div>
              <Input label="City" error={errors.city?.message} {...register('city')} placeholder="Amsterdam" />
              <Input label="Postcode" error={errors.postcode?.message} {...register('postcode')} placeholder="1234 AB" />
              <div className="sm:col-span-2">
                <Input label="Country" error={errors.country?.message} {...register('country')} placeholder="Netherlands" />
              </div>
            </div>
          </section>

          {/* Payment */}
          <section>
            <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-accent mb-6">
              03 — Payment Details
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <Input label="Card Number" error={errors.cardNumber?.message} {...register('cardNumber')} placeholder="1234567890123456" maxLength={16} />
              </div>
              <Input label="Expiry (MM/YY)" error={errors.expiry?.message} {...register('expiry')} placeholder="09/28" />
              <Input label="CVV" error={errors.cvv?.message} {...register('cvv')} placeholder="123" maxLength={4} />
            </div>
          </section>
        </div>

        {/* Summary sidebar */}
        <div className="flex flex-col gap-6">
          <div className="border border-border p-6">
            <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-dim mb-6">Order Summary</p>
            <div className="flex flex-col gap-4">
              {items.map((i) => (
                <div key={i.id} className="flex gap-4">
                  <img src={i.thumb} alt={i.title} className="w-14 h-14 object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-text truncate">{i.title}</p>
                    <p className="font-mono text-[9px] text-text-dim uppercase mt-0.5">{i.artist}</p>
                    <p className="font-mono text-xs text-accent mt-1">€ {(i.price * i.qty).toLocaleString()}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-border mt-6 pt-4 flex justify-between">
              <span className="font-mono text-[10px] uppercase text-text-muted">Total</span>
              <span className="font-mono text-lg text-accent">€ {total.toLocaleString()}</span>
            </div>
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={submitting}>
            {submitting ? 'Processing...' : 'Place Order'}
          </Button>

          <p className="font-mono text-[9px] text-text-dim text-center">
            This is a demo. No real payment is processed.
          </p>
        </div>
      </form>
    </div>
  )
}
