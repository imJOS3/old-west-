'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X, Check } from 'lucide-react'
import BookingButton from '@/components/BookingButton'
import { buttonClasses } from '@/components/ui'
import { SECTION_IDS } from './sections'

export type BarberProfile = {
  id: string
  name: string
  specialty: string
  photo?: string
  instagram?: string
  age?: number
  city?: string
  bio?: string
  experienceYears?: number
  trajectory?: string
  certifications?: string[]
  variant?: 'editorial' | 'classic' | 'minimal'
}

function firstNameOf(name: string) {
  return name.split(' ')[0]
}

function initials(name: string) {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function metaItems(barber: BarberProfile): string[] {
  return [
    barber.age ? `${barber.age} años` : null,
    barber.city ?? null,
    barber.experienceYears ? `${barber.experienceYears} años de oficio` : null,
  ].filter(Boolean) as string[]
}

/** Shared overlay + dialog chrome (Esc to close, scroll lock, focus the X). */
function ModalShell({
  labelId,
  onClose,
  className,
  children,
}: {
  labelId: string
  onClose: () => void
  className: string
  children: React.ReactNode
}) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelId}
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-background/90 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-xl border border-border bg-surface ${className}`}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background/70 text-foreground transition hover:border-primary"
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  )
}

function Actions({ barber, onClose }: { barber: BarberProfile; onClose: () => void }) {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <BookingButton section="team-modal" barberId={barber.id} className="px-6 py-3">
        Reservar con {firstNameOf(barber.name)}
      </BookingButton>
      <Link
        href={`/#${SECTION_IDS.gallery}`}
        onClick={onClose}
        className={buttonClasses('secondary', 'px-6 py-3')}
      >
        Ver sus cortes
      </Link>
    </div>
  )
}

function Trajectory({ text }: { text?: string }) {
  if (!text) return null
  return (
    <div className="mt-5">
      <p className="mb-1 font-mono text-xs uppercase tracking-wide text-primary">Trayectoria</p>
      <p className="text-sm text-muted">{text}</p>
    </div>
  )
}

export default function BarberModal({
  barber,
  onClose,
}: {
  barber: BarberProfile
  onClose: () => void
}) {
  const labelId = `barber-${barber.id}-name`
  const meta = metaItems(barber)

  // ——— Variant: editorial (photo left, content right) ———
  if (barber.variant === 'editorial') {
    return (
      <ModalShell labelId={labelId} onClose={onClose} className="max-w-3xl">
        <div className="grid md:grid-cols-[minmax(0,1fr)_1.2fr]">
          <div className="relative min-h-[260px] md:min-h-[460px]">
            <div
              className="absolute left-0 top-0 z-10 h-full w-1 barber-stripe"
              aria-hidden="true"
            />
            {barber.photo ? (
              <Image
                src={barber.photo}
                alt={barber.name}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-surface-alt">
                <span className="font-display text-5xl text-primary">{initials(barber.name)}</span>
              </div>
            )}
          </div>
          <div className="p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              {barber.specialty}
            </p>
            <h3 id={labelId} className="mt-1 font-display text-3xl">
              {barber.name}
            </h3>
            {meta.length ? (
              <p className="mt-2 font-mono text-xs text-muted">{meta.join(' · ')}</p>
            ) : null}
            {barber.bio ? <p className="mt-4 text-foreground">{barber.bio}</p> : null}
            <Trajectory text={barber.trajectory} />
            {barber.certifications?.length ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {barber.certifications.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-primary px-3 py-1 font-mono text-[11px] text-primary"
                  >
                    {c}
                  </span>
                ))}
              </div>
            ) : null}
            <Actions barber={barber} onClose={onClose} />
          </div>
        </div>
      </ModalShell>
    )
  }

  // ——— Variant: classic (centered, circular photo) ———
  if (barber.variant === 'classic') {
    return (
      <ModalShell labelId={labelId} onClose={onClose} className="max-w-lg">
        <div className="p-8 text-center">
          {barber.photo ? (
            <span className="mx-auto block h-28 w-28 overflow-hidden rounded-full border-2 border-primary">
              <Image
                src={barber.photo}
                alt={barber.name}
                width={112}
                height={112}
                className="h-full w-full object-cover"
              />
            </span>
          ) : (
            <span className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border-2 border-primary font-display text-3xl text-primary">
              {initials(barber.name)}
            </span>
          )}
          <h3 id={labelId} className="mt-4 font-display text-3xl">
            {barber.name}
          </h3>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            {barber.specialty}
          </p>
          <div className="mx-auto my-4 h-0.5 w-20 barber-stripe" aria-hidden="true" />
          {meta.length ? <p className="font-mono text-xs text-muted">{meta.join(' · ')}</p> : null}
          {barber.bio ? <p className="mt-4 text-foreground">{barber.bio}</p> : null}
          <Trajectory text={barber.trajectory} />
          {barber.certifications?.length ? (
            <ul className="mt-5 inline-flex flex-col gap-1.5 text-left">
              {barber.certifications.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm text-muted">
                  <Check size={15} className="shrink-0 text-primary" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          ) : null}
          <div className="mt-2">
            <Actions barber={barber} onClose={onClose} />
          </div>
        </div>
      </ModalShell>
    )
  }

  // ——— Variant: minimal (photo banner + stat tiles) ———
  return (
    <ModalShell labelId={labelId} onClose={onClose} className="max-w-xl">
      <div className="relative aspect-[16/9] w-full overflow-hidden">
        {barber.photo ? (
          <Image
            src={barber.photo}
            alt={barber.name}
            fill
            sizes="(min-width: 640px) 36rem, 100vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-surface-alt">
            <span className="font-display text-5xl text-primary">{initials(barber.name)}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute bottom-3 left-4 right-4">
          <h3 id={labelId} className="font-display text-3xl">
            {barber.name}
          </h3>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            {barber.specialty}
          </p>
        </div>
      </div>
      <div className="p-6">
        {barber.bio ? <p className="text-foreground">{barber.bio}</p> : null}
        {meta.length ? (
          <div className="mt-5 grid grid-cols-3 gap-3">
            {barber.age ? <Tile label="Edad" value={`${barber.age}`} /> : null}
            {barber.experienceYears ? (
              <Tile label="Años" value={`${barber.experienceYears}`} />
            ) : null}
            {barber.city ? <Tile label="Ciudad" value={barber.city.split(',')[0]} /> : null}
          </div>
        ) : null}
        {barber.trajectory ? <Trajectory text={barber.trajectory} /> : null}
        {barber.certifications?.length ? (
          <ul className="mt-5 space-y-1.5">
            {barber.certifications.map((c) => (
              <li key={c} className="flex items-start gap-2 text-sm text-muted">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                {c}
              </li>
            ))}
          </ul>
        ) : null}
        <Actions barber={barber} onClose={onClose} />
      </div>
    </ModalShell>
  )
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-alt p-3 text-center">
      <p className="font-display text-xl text-foreground">{value}</p>
      <p className="font-mono text-[10px] uppercase tracking-wide text-muted">{label}</p>
    </div>
  )
}
