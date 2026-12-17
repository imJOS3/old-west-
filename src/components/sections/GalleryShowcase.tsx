'use client'

import { useEffect, useState } from 'react'
import BookingButton from '@/components/BookingButton'
import { formatCop } from '@/lib/format'
import BeforeAfterSlider from './BeforeAfterSlider'

export type ShowcaseCut = {
  barberId: string
  barberName: string
  serviceId: string
  serviceName: string
  durationMinutes: number
  priceCop: number
  before: { src: string; alt: string }
  after: { src: string; alt: string }
}

export default function GalleryShowcase({ cuts }: { cuts: ShowcaseCut[] }) {
  const [active, setActive] = useState(0)

  // A barber modal's "Ver sus cortes" activates that barber's tab (same page).
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail
      const i = cuts.findIndex((c) => c.barberId === id)
      if (i >= 0) setActive(i)
    }
    window.addEventListener('select-cut', onSelect)
    return () => window.removeEventListener('select-cut', onSelect)
  }, [cuts])

  const cut = cuts[active]

  return (
    <div>
      <div className="flex items-center justify-center gap-3">
        <div role="tablist" aria-label="Barberos" className="flex flex-wrap justify-center gap-2">
          {cuts.map((c, i) => (
            <button
              key={c.barberId}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`rounded-full px-5 py-2 font-mono text-sm uppercase tracking-wide transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                i === active
                  ? 'bg-primary text-background'
                  : 'border border-border text-muted hover:border-primary hover:text-foreground'
              }`}
            >
              {c.barberName.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* key → re-mounts on tab change for a soft fade (honours reduced-motion). */}
      <div
        key={active}
        role="tabpanel"
        className="animate-fade-up mt-8 grid items-center gap-8 md:grid-cols-[3fr_2fr]"
      >
        <div className="mx-auto w-full max-w-[min(52vh,480px)] sm:max-w-[min(64vh,680px)]">
          <BeforeAfterSlider before={cut.before} after={cut.after} />
        </div>

        <div className="flex flex-col justify-center">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            {cut.barberName}
          </p>
          <h3 className="mt-1 font-display text-3xl">{cut.serviceName}</h3>

          <dl className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between border-b border-border pb-2">
              <dt className="text-muted">Duración</dt>
              <dd className="font-mono text-foreground">{cut.durationMinutes} min</dd>
            </div>
            <div className="flex justify-between border-b border-border pb-2">
              <dt className="text-muted">Precio</dt>
              <dd className="font-mono text-foreground">{formatCop(cut.priceCop)}</dd>
            </div>
          </dl>

          <BookingButton
            section="gallery-showcase"
            serviceId={cut.serviceId}
            barberId={cut.barberId}
            className="mt-6 px-6 py-3"
          >
            Quiero este corte
          </BookingButton>
        </div>
      </div>
    </div>
  )
}
