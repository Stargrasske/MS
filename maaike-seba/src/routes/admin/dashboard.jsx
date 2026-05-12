import { createFileRoute, useNavigate, Link } from '@tanstack/react-router'
import { useAdminStore } from '../../store/admin'
import { artworks } from '../../data/artworks'
import { useEffect } from 'react'
import { LogOut, Package, DollarSign, Eye, Grid } from 'lucide-react'

export const Route = createFileRoute('/admin/dashboard')({
  component: AdminDashboard,
})

function AdminDashboard() {
  const { isAuthenticated, logout } = useAdminStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) navigate({ to: '/admin' })
  }, [isAuthenticated, navigate])

  if (!isAuthenticated) return null

  const totalValue = artworks.filter((a) => a.available).reduce((s, a) => s + a.price, 0)
  const available = artworks.filter((a) => a.available).length
  const sold = artworks.filter((a) => !a.available).length

  const stats = [
    { label: 'Total Works', value: artworks.length, icon: Grid },
    { label: 'Available', value: available, icon: Package },
    { label: 'Sold', value: sold, icon: Eye },
    { label: 'Inventory Value', value: `€ ${totalValue.toLocaleString()}`, icon: DollarSign },
  ]

  return (
    <div className="max-w-360 mx-auto px-6 py-10">
      {/* Top bar */}
      <div className="flex items-center justify-between border-b border-border pb-6 mb-10">
        <div>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-1">Admin Panel</p>
          <h1 className="text-2xl font-medium text-accent">Dashboard</h1>
        </div>
        <button
          onClick={() => { logout(); navigate({ to: '/admin' }) }}
          className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-text-dim hover:text-error transition-colors"
        >
          <LogOut size={13} /> Logout
        </button>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border mb-10">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-surface p-6 flex flex-col gap-3">
            <Icon size={16} className="text-text-dim" />
            <p className="font-mono text-2xl text-accent">{value}</p>
            <p className="font-mono text-[9px] uppercase tracking-widest text-text-dim">{label}</p>
          </div>
        ))}
      </div>

      {/* Artwork table */}
      <div className="border border-border">
        <div className="flex items-center justify-between p-5 border-b border-border">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">Artwork Inventory</p>
          <Link
            to="/admin/artworks"
            className="font-mono text-[10px] uppercase tracking-widest text-accent hover:text-[#22efff] transition-colors"
          >
            Manage →
          </Link>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              {['Title', 'Artist', 'Category', 'Price', 'Edition', 'Status'].map((col) => (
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
                <td className="px-5 py-4 text-sm text-text">{a.title}</td>
                <td className="px-5 py-4 font-mono text-[10px] text-text-muted">{a.artist}</td>
                <td className="px-5 py-4">
                  <span className="font-mono text-[9px] uppercase px-2 py-1 border border-border text-text-dim">
                    {a.category}
                  </span>
                </td>
                <td className="px-5 py-4 font-mono text-xs text-accent">€ {a.price.toLocaleString()}</td>
                <td className="px-5 py-4 font-mono text-[10px] text-text-muted">{a.edition}</td>
                <td className="px-5 py-4">
                  <span className={`font-mono text-[9px] uppercase px-2 py-1 border ${a.available ? 'border-success/30 text-success' : 'border-error/30 text-error'}`}>
                    {a.available ? 'Available' : 'Sold'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
