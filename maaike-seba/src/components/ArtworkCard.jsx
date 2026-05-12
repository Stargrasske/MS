import { Link } from '@tanstack/react-router'
import { useCartStore } from '../store/cart'
import { Button } from './Button'

export function ArtworkCard({ artwork }) {
  const addItem = useCartStore((s) => s.addItem)

  return (
    <div className="group relative flex flex-col border border-border hover:border-pink transition-colors bg-surface">
      {/* Image */}
      <Link to="/gallery/$id" params={{ id: String(artwork.id) }} className="block overflow-hidden relative aspect-4/5">
        <img
          src={artwork.thumb}
          alt={artwork.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {!artwork.available && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-muted border border-text-dim px-3 py-1">
              Sold
            </span>
          </div>
        )}
        {/* Quick info overlay */}
        <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <p className="font-mono text-[10px] tracking-[0.15em] text-accent uppercase">{artwork.medium}</p>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <Link to="/gallery/$id" params={{ id: String(artwork.id) }}>
            <h3 className="text-sm font-medium text-text hover:text-accent transition-colors">{artwork.title}</h3>
          </Link>
          <p className="font-mono text-[10px] tracking-widest text-text-dim mt-0.5 uppercase">{artwork.artist} · {artwork.year}</p>
        </div>

        <div className="mt-auto flex items-center justify-between">
          <div>
            <p className="font-mono text-xs text-accent">€ {artwork.price.toLocaleString()}</p>
            <p className="font-mono text-[9px] text-text-dim uppercase">{artwork.edition}</p>
          </div>

          {artwork.available ? (
            <Button
              size="sm"
              onClick={() => addItem(artwork)}
              className="text-[9px] px-3 py-1.5"
            >
              Add to cart
            </Button>
          ) : (
            <span className="font-mono text-[9px] uppercase tracking-wider text-text-dim">Sold</span>
          )}
        </div>
      </div>
    </div>
  )
}
