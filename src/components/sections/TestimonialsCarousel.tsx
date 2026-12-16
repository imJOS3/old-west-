'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import StarRating from '@/components/StarRating'
import { formatDayMonth } from '@/lib/format'
import type { Testimonial } from '@/config/schema'

/** Accessible, manually-controlled testimonials carousel (buttons + dots). */
export default function TestimonialsCarousel({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0)
  const count = items.length
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count)
  const current = items[index]

  return (
    <div
      className="mx-auto max-w-2xl"
      role="group"
      aria-roledescription="carrusel"
      aria-label="Reseñas de clientes"
    >
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <StarRating value={current.stars} className="text-xl" />
        <blockquote className="mt-4 text-lg text-foreground">
          <p>“{current.text}”</p>
        </blockquote>
        <figcaption className="mt-5 font-mono text-sm text-muted">
          <span className="font-semibold text-foreground">{current.name}</span>
          {current.service ? ` · ${current.service}` : ''} · {formatDayMonth(current.date)}
        </figcaption>
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Reseña anterior"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-foreground transition hover:border-primary"
        >
          <ChevronLeft size={20} />
        </button>

        <div className="flex gap-2" role="tablist" aria-label="Seleccionar reseña">
          {items.map((item, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Reseña ${i + 1} de ${count}`}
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
          aria-label="Reseña siguiente"
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-foreground transition hover:border-primary"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        Reseña {index + 1} de {count}
      </p>
    </div>
  )
}
