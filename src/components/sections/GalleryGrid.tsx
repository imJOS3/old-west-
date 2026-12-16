'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { GalleryItem } from '@/config/schema'
import BeforeAfterSlider from './BeforeAfterSlider'

export default function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const singles = items.filter((item) => !item.before)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const lastFocused = useRef<HTMLElement | null>(null)

  const open = useCallback((index: number) => {
    lastFocused.current = document.activeElement as HTMLElement | null
    setOpenIndex(index)
  }, [])

  const close = useCallback(() => {
    setOpenIndex(null)
    lastFocused.current?.focus()
  }, [])

  const go = useCallback(
    (delta: number) => {
      setOpenIndex((current) =>
        current === null ? current : (current + delta + singles.length) % singles.length,
      )
    },
    [singles.length],
  )

  useEffect(() => {
    if (openIndex === null) return
    closeButtonRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [openIndex, close, go])

  const active = openIndex === null ? null : singles[openIndex]

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {items.map((item, i) => {
          if (item.before) {
            return <BeforeAfterSlider key={`pair-${i}`} before={item.before} after={item} />
          }
          const singleIndex = singles.indexOf(item)
          return (
            <button
              key={`single-${i}`}
              type="button"
              onClick={() => open(singleIndex)}
              className="group relative aspect-[4/5] overflow-hidden rounded-lg border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              aria-label={`Ampliar imagen: ${item.alt}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-background/0 transition-colors group-hover:bg-background/20" />
            </button>
          )
        })}
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/95 p-4"
          onClick={close}
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={close}
            aria-label="Cerrar"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-foreground transition hover:border-primary"
          >
            <X size={20} />
          </button>

          {singles.length > 1 ? (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  go(-1)
                }}
                aria-label="Anterior"
                className="absolute left-4 inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-foreground transition hover:border-primary"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  go(1)
                }}
                aria-label="Siguiente"
                className="absolute right-4 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-md border border-border bg-surface text-foreground transition hover:border-primary"
              >
                <ChevronRight size={22} />
              </button>
            </>
          ) : null}

          <div className="relative h-[80vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
            <p className="absolute inset-x-0 -bottom-8 text-center font-mono text-sm text-muted">
              {active.alt}
            </p>
          </div>
        </div>
      ) : null}
    </>
  )
}
