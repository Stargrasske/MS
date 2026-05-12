import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ArtworkCard } from '../components/ArtworkCard'
import { artworks, categories } from '../data/artworks'

export const Route = createFileRoute('/gallery/')({
  component: GalleryPage,
})

function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [sort, setSort] = useState('default')

  const filtered = artworks
    .filter((a) => activeCategory === 'all' || a.category === activeCategory)
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'year') return b.year - a.year
      return 0
    })

  return (
    <div className="max-w-360 mx-auto px-6 py-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-border pb-8">
        <div className="border-l-2 border-pink pl-4">
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-2">
            Portfolio &amp; Webshop
          </p>
          <h1 className="text-3xl md:text-4xl font-medium text-text tracking-tight">
            Gallery
          </h1>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-mono text-[10px] tracking-[0.15em] uppercase px-3 py-1.5 transition-colors border ${
                  activeCategory === cat
                    ? 'border-accent text-accent bg-accent/10'
                    : 'border-border text-text-dim hover:text-text-muted hover:border-border-bright'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-surface border border-border text-text-muted font-mono text-[10px] tracking-widest uppercase px-3 py-1.5 focus:outline-none focus:border-accent cursor-pointer"
          >
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="year">Year: Newest</option>
          </select>
        </div>
      </div>

      <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-text-dim mb-8">
        {filtered.length} works
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
        {filtered.map((artwork) => (
          <div key={artwork.id} className="bg-bg">
            <ArtworkCard artwork={artwork} />
          </div>
        ))}
      </div>
    </div>
  )
}

