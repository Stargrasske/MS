import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'

export const Route = createFileRoute('/')({
  component: SplashPage,
})

function SplashPage() {
  const [booting, setBooting] = useState(true)
  const [line, setLine] = useState(0)

  const bootLines = [
    'INITIALIZE SEQUENCE',
    'LOADING PORTFOLIO DATA...',
    'CONNECTING TO GALLERY NODE...',
    'SYSTEM READY',
  ]

  useEffect(() => {
    if (line < bootLines.length) {
      const t = setTimeout(() => setLine((l) => l + 1), 500)
      return () => clearTimeout(t)
    } else {
      const t = setTimeout(() => setBooting(false), 600)
      return () => clearTimeout(t)
    }
  }, [bootLines.length, line])

  return (
    <div className="relative min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center overflow-hidden dot-grid scanlines">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-radial-[at_50%_50%] from-[#12001a] via-bg to-bg" />

      <div className="relative z-10 flex flex-col items-center gap-10 px-6 text-center max-w-2xl">

        {/* System status terminal */}
        <div className="w-full border border-border bg-[#0d0d0d] p-5 text-left">
          <p className="font-mono text-[10px] text-text-dim mb-3 tracking-widest uppercase">System Terminal v1.0</p>
          <div className="space-y-1.5">
            {bootLines.slice(0, line).map((l, i) => (
              <p key={i} className="font-mono text-[11px] text-accent tracking-widest">
                {'>'} {l}
                {i === line - 1 && <span className="cursor-blink ml-1">_</span>}
              </p>
            ))}
          </div>
          {/* Boot progress bar */}
          <div className="mt-4 h-px bg-border overflow-hidden">
            <div
              className="h-full bg-accent boot-bar"
              style={{ animationPlayState: booting ? 'running' : 'paused' }}
            />
          </div>
        </div>

        {/* Main title */}
        <div className={`transition-all duration-700 ${!booting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <h1 className="font-mono text-4xl md:text-6xl font-bold tracking-[0.12em] text-accent flicker">
            MAAIKE&amp;SEBA
          </h1>
          <p className="font-mono text-[11px] tracking-[0.35em] uppercase text-text-muted mt-3">
            Portfolio &amp; Webshop
          </p>
        </div>

        {/* CTA */}
        <div className={`transition-all duration-700 delay-300 ${!booting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-3 bg-pink text-white px-8 py-4 font-mono text-[11px] tracking-[0.25em] uppercase hover:bg-[#ff2d9f] transition-all duration-300"
          >
            Enter Gallery →
          </Link>
        </div>

        {/* Coordinates */}
        <p className={`font-mono text-[9px] tracking-[0.3em] uppercase text-border-bright transition-all duration-700 delay-500 ${!booting ? 'opacity-100' : 'opacity-0'}`}>
          Tokyo / Amsterdam &nbsp;·&nbsp; Est. 2020
        </p>
      </div>
    </div>
  )
}
