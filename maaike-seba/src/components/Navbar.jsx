import { Link } from '@tanstack/react-router'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useCartStore } from '../store/cart'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const count = useCartStore((s) => s.items.reduce((sum, i) => sum + i.qty, 0))

  const links = [
    { to: '/gallery', label: 'Gallery' },
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg/90 backdrop-blur-sm">
      <div className="max-w-360 mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="font-mono text-sm tracking-[0.2em] text-text transition-colors">
          MAAIKE<span className="text-pink">&</span>SEBA
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-mono text-xs tracking-[0.15em] text-text-muted hover:text-text transition-colors uppercase"
              activeProps={{ className: 'text-accent' }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <Link to="/cart" className="relative text-text-muted hover:text-text transition-colors">
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-pink text-white text-[9px] font-bold font-mono flex items-center justify-center">
                {count}
              </span>
            )}
          </Link>

          <button
            className="md:hidden text-text-muted hover:text-text transition-colors"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-border bg-bg px-6 py-6 flex flex-col gap-6">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="font-mono text-xs tracking-[0.2em] uppercase text-text-muted hover:text-text transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}
