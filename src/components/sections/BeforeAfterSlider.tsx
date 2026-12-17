'use client'

import { useId, useRef, useState } from 'react'
import Image from 'next/image'

type ImageRef = { src: string; alt: string }

/**
 * Accessible before/after comparison. Drag the centre handle (mouse, touch,
 * pen) or use the range bar below (keyboard-operable). The image area itself
 * stays scrollable on touch — only the handle captures the gesture. The
 * "before" image is clipped over the "after" image.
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
  const trackRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  // Drag the divider directly on the image (mouse, touch and pen via pointer events).
  function setFromClientX(clientX: number) {
    const el = trackRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    setPosition(Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100)))
  }

  return (
    <figure className="group relative">
      <div className="photo-frame relative">
        <span className="photo-frame-corner photo-frame-corner-tl" />
        <span className="photo-frame-corner photo-frame-corner-tr" />
        <span className="photo-frame-corner photo-frame-corner-bl" />
        <span className="photo-frame-corner photo-frame-corner-br" />
        <div
          ref={trackRef}
          className="photo-frame-inner relative aspect-[1/1] select-none overflow-hidden"
        >
          <Image
            src={after.src}
            alt={after.alt}
            fill
            draggable={false}
            sizes="(min-width: 768px) 33vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
            <Image
              src={before.src}
              alt={before.alt}
              fill
              draggable={false}
              sizes="(min-width: 768px) 33vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Divider — only the handle captures the pointer, so the image stays scrollable. */}
          <div
            className="pointer-events-none absolute inset-y-0 w-0.5 bg-primary"
            style={{ left: `${position}%` }}
            aria-hidden="true"
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label="Deslizar para comparar"
              onPointerDown={(e) => {
                dragging.current = true
                e.currentTarget.setPointerCapture(e.pointerId)
              }}
              onPointerMove={(e) => {
                if (dragging.current) setFromClientX(e.clientX)
              }}
              onPointerUp={() => {
                dragging.current = false
              }}
              onPointerCancel={() => {
                dragging.current = false
              }}
              className="pointer-events-auto absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 touch-none cursor-ew-resize items-center justify-center rounded-full bg-primary text-background text-xs"
            >
              ↔
            </button>
          </div>

          <span className="pointer-events-none absolute bottom-2 left-2 rounded bg-background/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-foreground">
            Antes
          </span>
          <span className="pointer-events-none absolute bottom-2 right-2 rounded bg-primary/90 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-background">
            Después
          </span>
        </div>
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
