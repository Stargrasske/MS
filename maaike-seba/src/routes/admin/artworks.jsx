import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { useAdminStore } from '../../store/admin'
import { artworks as initialArtworks } from '../../data/artworks'
import { useEffect, useState } from 'react'
import { LogOut, ArrowLeft, ToggleLeft, ToggleRight } from 'lucide-react'

export const Route = createFileRoute('/admin/artworks')({
  component: AdminArtworksPage,
})

function AdminArtworksPage() {
  const { isAuthenticated, logout } = useAdminStore()
  const navigate = useNavigate()
  const [artworks, setArtworks] = useState(initialArtworks)
  const [saved, setSaved] = useState(null)

  useEffect(() => {
    if (!isAuthenticated) navigate({ to: '/admin' })
  }, [isAuthenticated, navigate])

  if (!isAuthenticated) return null

  const toggleAvailable = (id) => {
    setArtworks((prev) =>
      prev.map((a) => (a.id === id ? { ...a, available: !a.available } : a))
    )
    setSaved(id)
    setTimeout(() => setSaved(null), 1500)
  }

  const available = artworks.filter((a) => a.available).length

  return (
    <div className="max-w-360 mx-auto px-6 py-10">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-border pb-6 mb-10">
        <div className="flex items-center gap-6">
          <Link
            to="/admin/dashboard"
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-text-dim hover:text-text-muted transition-colors"
          >
            <ArrowLeft size={12} /> Dashboard
          </Link>
          <div>
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-1">Admin Panel</p>
            <h1 className="text-2xl font-medium text-accent">Manage Artworks</h1>
          </div>
        </div>
        <button
          onClick={() => { logout(); navigate({ to: '/admin' }) }}
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-text-dim hover:text-error transition-colors"
        >
          <LogOut size={13} /> Logout
        </button>
      </div>

      {/* Summary */}
      <div className="flex items-center gap-6 mb-8">
        <div className="border border-border bg-surface px-5 py-3 flex items-center gap-4">
          <p className="font-mono text-[9px] uppercase tracking-widest text-text-dim">Total</p>
          <p className="font-mono text-xl text-accent">{artworks.length}</p>
        </div>
        <div className="border border-border bg-surface px-5 py-3 flex items-center gap-4">
          <p className="font-mono text-[9px] uppercase tracking-widest text-text-dim">Available</p>
          <p className="font-mono text-xl text-success">{available}</p>
        </div>
        <div className="border border-border bg-surface px-5 py-3 flex items-center gap-4">
          <p className="font-mono text-[9px] uppercase tracking-widest text-text-dim">Sold</p>
          <p className="font-mono text-xl text-error">{artworks.length - available}</p>
        </div>
        <p className="font-mono text-[9px] text-text-dim ml-auto">
          * Changes are session-only (demo mode)
        </p>
      </div>

      {/* Table */}
      <div className="border border-border">
        <div className="p-5 border-b border-border">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">Artwork Inventory</p>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {['Image', 'Title', 'Artist', 'Category', 'Price', 'Edition', 'Status', 'Toggle'].map((col) => (
                <th
                  key={col}
                  className="px-5 py-3 text-left font-mono text-[9px] uppercase tracking-widest text-text-dim"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {artworks.map((a, idx) => (
              <tr
                key={a.id}
                className={`border-b border-surface-2 hover:bg-surface transition-colors ${idx === artworks.length - 1 ? 'border-0' : ''}`}
              >
                <td className="px-5 py-3">
                  <div className="w-10 h-10 overflow-hidden border border-border">
                    <img src={a.thumb} alt={a.title} className="w-full h-full object-cover" />
                  </div>
                </td>
                <td className="px-5 py-4">
                  <Link
                    to="/gallery/$id"
                    params={{ id: String(a.id) }}
                    className="text-sm text-text hover:text-accent transition-colors"
                  >
                    {a.title}
                  </Link>
                </td>
                <td className="px-5 py-4 font-mono text-[10px] text-text-muted">{a.artist}</td>
                <td className="px-5 py-4">
                  <span className="font-mono text-[9px] uppercase px-2 py-1 border border-border text-text-dim">
                    {a.category}
                  </span>
                </td>
                <td className="px-5 py-4 font-mono text-xs text-accent">€ {a.price.toLocaleString()}</td>
                <td className="px-5 py-4 font-mono text-[10px] text-text-muted">{a.edition}</td>
                <td className="px-5 py-4">
                  <span
                    className={`font-mono text-[9px] uppercase px-2 py-1 border ${
                      a.available
                        ? 'border-success/30 text-success'
                        : 'border-error/30 text-error'
                    }`}
                  >
                    {a.available ? 'Available' : 'Sold'}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <button
                    onClick={() => toggleAvailable(a.id)}
                    className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest transition-colors hover:opacity-80"
                    title={a.available ? 'Mark as sold' : 'Mark as available'}
                  >
                    {a.available ? (
                      <>
                        <ToggleRight size={16} className="text-success" />
                        <span className={`${saved === a.id ? 'text-success' : 'text-text-dim'}`}>
                          {saved === a.id ? 'Saved' : 'Mark sold'}
                        </span>
                      </>
                    ) : (
                      <>
                        <ToggleLeft size={16} className="text-error" />
                        <span className={`${saved === a.id ? 'text-success' : 'text-text-dim'}`}>
                          {saved === a.id ? 'Saved' : 'Restore'}
                        </span>
                      </>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
