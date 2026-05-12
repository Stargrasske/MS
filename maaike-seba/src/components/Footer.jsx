import { Link } from '@tanstack/react-router'

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="max-w-360 mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-[10px] tracking-[0.2em] text-text-dim uppercase">
          © 2026 Maaike & Seba — System V1.0 — Tokyo / Amsterdam
        </p>
        <nav className="flex items-center gap-6">
          {[
            { to: '/gallery', label: 'Gallery' },
            { to: '/about', label: 'About' },
            { to: '/contact', label: 'Contact' },
            { to: '/admin', label: 'Admin' },
          ].map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="font-mono text-[10px] tracking-[0.15em] uppercase text-text-dim hover:text-pink transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
