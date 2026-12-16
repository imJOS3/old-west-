'use client'

import { useId, useState } from 'react'
import Image from 'next/image'

type ImageRef = { src: string; alt: string }

/**
 * Accessible before/after comparison. A range input (keyboard-operable) drives
 * the reveal position; the "before" image is clipped over the "after" image.
 */
export default function BeforeAfterSlider({
  before,
  after,
}: {
  before: ImageRef
  after: ImageRef
}) {
  const [position, setPosition] = useState(50)
  const inputId = useId()

  return (
    <figure className="group relative">
      <div className="relative aspect-[4/5] select-none overflow-hidden rounded-lg border border-border">
        <Image
          src={after.src}
          alt={after.alt}
          fill
          sizes="(min-width: 768px) 33vw, 50vw"
          className="object-cover"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image
            src={before.src}
            alt={before.alt}
            fill
            sizes="(min-width: 768px) 33vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Divider */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        >
          <span className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-background text-xs">
            ↔
          </span>
        </div>

        <span className="pointer-events-none absolute bottom-2 left-2 rounded bg-background/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-foreground">
          Antes
        </span>
        <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-primary/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-background">
          Después
        </span>
      </div>

      <label htmlFor={inputId} className="sr-only">
        Comparar antes y después: deslizar para revelar
      </label>
      <input
        id={inputId}
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        className="mt-3 w-full accent-[var(--color-primary)]"
        aria-label="Comparar antes y después"
      />
    </figure>
  )
}
