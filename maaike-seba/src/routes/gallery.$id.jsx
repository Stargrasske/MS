import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { artworks } from '../data/artworks'
import { useCartStore } from '../store/cart'
import { Button } from '../components/Button'
import { ArrowLeft, ZoomIn } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/gallery/$id')({
  loader: ({ params }) => {
    const artwork = artworks.find((a) => String(a.id) === params.id)
    if (!artwork) throw notFound()
    return artwork
  },
  component: ArtworkDetailPage,
})

function ArtworkDetailPage() {
  const artwork = Route.useLoaderData()
  const addItem = useCartStore((s) => s.addItem)
  const [added, setAdded] = useState(false)
  const [zoomed, setZoomed] = useState(false)

  const handleAdd = () => {
    addItem(artwork)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const related = artworks.filter((a) => a.id !== artwork.id && a.category === artwork.category).slice(0, 3)

  return (
    <div className="max-w-360 mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <Link
        to="/gallery"
        className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] uppercase text-text-dim hover:text-text-muted transition-colors mb-10"
      >
        <ArrowLeft size={12} /> Gallery
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border">
        {/* Image */}
        <div
          className="relative overflow-hidden aspect-square cursor-zoom-in bg-surface"
          onClick={() => setZoomed(true)}
        >
          <img
            src={artwork.image}
            alt={artwork.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 text-text-muted opacity-60">
            <ZoomIn size={16} />
          </div>
        </div>

        {/* Details */}
        <div className="border-t lg:border-t-0 lg:border-l border-border p-8 md:p-12 flex flex-col gap-8">
          {/* Title block */}
          <div className="border-b border-border pb-8">
            <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-2">
              {artwork.artist} · {artwork.year}
            </p>
            <h1 className="text-2xl md:text-3xl font-medium text-text">{artwork.title}</h1>
          </div>

          {/* Specs */}
          <dl className="grid grid-cols-2 gap-4">
            {[
              { label: 'Medium', value: artwork.medium },
              { label: 'Dimensions', value: artwork.dimensions },
              { label: 'Edition', value: artwork.edition },
              { label: 'Category', value: artwork.category },
            ].map(({ label, value }) => (
              <div key={label}>
                <dt className="font-mono text-[9px] tracking-[0.2em] uppercase text-text-dim mb-1">{label}</dt>
                <dd className="text-sm text-text">{value}</dd>
              </div>
            ))}
          </dl>

          {/* Description */}
          <p className="text-sm text-text-muted leading-relaxed">{artwork.description}</p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {artwork.tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[9px] tracking-[0.15em] uppercase px-2 py-1 border border-border text-text-dim"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Price + CTA */}
          <div className="mt-auto pt-8 border-t border-border flex items-center justify-between gap-4">
            <div>
              <p className="font-mono text-2xl text-accent">€ {artwork.price.toLocaleString()}</p>
              <p className="font-mono text-[9px] uppercase text-text-dim mt-0.5">{artwork.edition}</p>
            </div>

            {artwork.available ? (
              <Button onClick={handleAdd} size="lg" className={added ? 'bg-success text-black border-success' : ''}>
                {added ? 'Added ✓' : 'Add to Cart'}
              </Button>
            ) : (
              <div className="border border-border-bright px-6 py-4">
                <span className="font-mono text-[11px] uppercase tracking-widest text-text-dim">Sold</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-20">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-8">
            Related Works
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border">
            {related.map((a) => (
              <div key={a.id} className="bg-bg">
                <Link to="/gallery/$id" params={{ id: String(a.id) }} className="group block border border-transparent hover:border-border transition-colors">
                  <div className="overflow-hidden aspect-4/3">
                    <img src={a.thumb} alt={a.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-text group-hover:text-accent transition-colors">{a.title}</p>
                    <p className="font-mono text-[10px] text-text-dim mt-1">€ {a.price.toLocaleString()}</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Zoom lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center cursor-zoom-out p-4"
          onClick={() => setZoomed(false)}
        >
          <img src={artwork.image} alt={artwork.title} className="max-w-full max-h-full object-contain" />
        </div>
      )}
    </div>
  )
}
