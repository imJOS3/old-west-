'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import PhotoFrame from '@/components/PhotoFrame'
import type { VenueImage } from '@/config/schema'

/**
 * Carousel of shop photos, one framed photo at a time. Keeps the brass
 * PhotoFrame design and reuses the accessible control style of the testimonials
 * carousel (prev / dots / next, keyboard-operable, announced via aria-live).
 */
export default function VenueCarousel({ images }: { images: VenueImage[] }) {
  const [index, setIndex] = useState(0)
  const count = images.length
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count)
  const current = images[index]

  return (
    <div role="group" aria-roledescription="carrusel" aria-label="Fotos del local">
      <PhotoFrame
        src={current.src}
        alt={current.alt}
        sizes="(min-width: 768px) 50vw, 100vw"
        aspectClass="aspect-[4/3]"
      />

      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Foto anterior"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-foreground transition hover:border-primary"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex gap-2" role="tablist" aria-label="Seleccionar foto">
          {images.map((image, i) => (
            <button
              key={`${image.src}-${i}`}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Foto ${i + 1} de ${count}`}
              onClick={() => setIndex(i)}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                i === index ? 'bg-primary' : 'bg-muted/40 hover:bg-muted'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Foto siguiente"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-foreground transition hover:border-primary"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        Foto {index + 1} de {count}
      </p>
    </div>
  )
}
