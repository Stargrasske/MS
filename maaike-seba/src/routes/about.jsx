import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

function AboutPage() {
  return (
    <div className="max-w-360 mx-auto px-6 py-16">
      {/* Header */}
      <div className="border-b border-border pb-8 mb-16">
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-text-dim mb-2">The Artists</p>
        <h1 className="text-3xl font-medium text-text">About Maaike &amp; Seba</h1>
      </div>

      {/* Bios */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border mb-20">
        {/* Maaike */}
        <div className="p-8 md:p-12 border-b lg:border-b-0 lg:border-r border-border">
          <div className="w-full aspect-4/3 bg-surface mb-8 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=800&q=80"
              alt="Maaike in studio"
              className="w-full h-full object-cover opacity-60"
            />
          </div>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-3">Maaike van Berg</p>
          <h2 className="text-xl font-medium text-text mb-4">Painter &amp; Mixed Media</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-4">
            Based between Amsterdam and Tokyo, Maaike works primarily in oil, acrylic and resin. Her practice investigates material honesty — the vulnerability and permanence of physical surfaces.
          </p>
          <p className="text-sm text-text-muted leading-relaxed">
            Exhibited at FOAM Amsterdam, Tokyo Wonder Site, and Galerie Ron Mandos. Represented by Galerie Fons Welters, Amsterdam.
          </p>
        </div>

        {/* Seba */}
        <div className="p-8 md:p-12">
          <div className="w-full aspect-4/3 bg-surface mb-8 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80"
              alt="Seba in studio"
              className="w-full h-full object-cover opacity-60"
            />
          </div>
          <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-accent mb-3">Seba Kimura</p>
          <h2 className="text-xl font-medium text-text mb-4">Photography &amp; Print</h2>
          <p className="text-sm text-text-muted leading-relaxed mb-4">
            Seba's photographic and printmaking practice draws from urban geometry, signal theory, and the aesthetics of information architecture. Working in both Tokyo and Amsterdam.
          </p>
          <p className="text-sm text-text-muted leading-relaxed">
            Work in the collections of the Stedelijk Museum Amsterdam and the Museum of Contemporary Art Tokyo.
          </p>
        </div>
      </div>

      {/* Colophon */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {[
          { label: 'Founded', value: '2020', sub: 'Tokyo / Amsterdam' },
          { label: 'Exhibitions', value: '28+', sub: 'International' },
          { label: 'Works in Circulation', value: '400+', sub: 'Globally' },
        ].map(({ label, value, sub }) => (
          <div key={label} className="border border-border p-8 text-center">
            <p className="font-mono text-3xl text-accent mb-1">{value}</p>
            <p className="font-mono text-[10px] uppercase tracking-widest text-text">{label}</p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-text-dim mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="border border-border p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-text-dim mb-1">Start Collecting</p>
          <p className="text-lg text-text">View available works in the gallery.</p>
        </div>
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 bg-pink text-white px-8 py-4 font-mono text-[11px] uppercase tracking-widest hover:bg-[#ff2d9f] transition-all duration-300"
        >
          Enter Gallery →
        </Link>
      </div>
    </div>
  )
}
