'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { X, Check, Scissors, type LucideProps } from 'lucide-react'
import BookingButton from '@/components/BookingButton'
import { buttonClasses } from '@/components/ui'
import { SECTION_IDS } from './sections'

export type BarberSignature = {
  accent: string
  border: 'fade' | 'pole' | 'diagonal'
  icon: 'razor' | 'scissors' | 'machine'
  seal: string
}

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
  signature?: BarberSignature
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

const BORDER_CLASS: Record<BarberSignature['border'], string> = {
  fade: 'barber-border-fade',
  pole: 'barber-border-pole',
  diagonal: 'barber-border-diagonal',
}

/** Signature icons drawn with the barber's accent (via currentColor). */
const SIGNATURE_ICONS: Record<BarberSignature['icon'], (p: LucideProps) => React.ReactNode> = {
  scissors: (p) => <Scissors {...p} />,
  razor: ({ size = 24, ...p }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...p}
    >
      <path d="M3 21l8-8" />
      <path d="M11 13 21 3c-.5 4.2-2.6 7.6-6.2 9.4-1.4.7-2.9.9-3.8.6z" />
    </svg>
  ),
  machine: ({ size = 24, ...p }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...p}
    >
      <rect x="5" y="3" width="14" height="9" rx="1.5" />
      <path d="M6 12v3M9 12v3M12 12v3M15 12v3M18 12v3" />
      <path d="M9 15h6v5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1z" />
    </svg>
  ),
}

/** Shared overlay + dialog chrome (Esc to close, scroll lock, focus the X). */
function ModalShell({
  labelId,
  onClose,
  className,
  style,
  children,
}: {
  labelId: string
  onClose: () => void
  className: string
  style?: React.CSSProperties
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
        style={style}
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-xl border border-border bg-surface ${className}`}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-background/70 text-foreground transition hover:border-primary"
        >
          <X size={18} />
        </button>
        {children}
      </div>
    </div>
  )
}

function Tile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-surface-alt p-3 text-center">
      <p className="font-display text-xl text-foreground">{value}</p>
      <p className="font-mono text-[10px] uppercase leading-tight tracking-wide text-muted">
        {label}
      </p>
    </div>
  )
}

function ReserveButton({ barber, className }: { barber: BarberProfile; className: string }) {
  return (
    <BookingButton section="team-modal" barberId={barber.id} className={className}>
      Reservar con {firstNameOf(barber.name)}
    </BookingButton>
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
  const sig = barber.signature
  // The barber's accent becomes the modal's primary token, so every `*-primary`
  // utility and custom border inside picks it up. Utilities resolve to
  // --brand-primary (Tailwind @theme inline); the border CSS reads --color-primary.
  const accentStyle = sig
    ? ({ '--brand-primary': sig.accent, '--color-primary': sig.accent } as React.CSSProperties)
    : undefined
  const SignatureIcon = sig ? SIGNATURE_ICONS[sig.icon] : null

  return (
    <ModalShell labelId={labelId} onClose={onClose} className="max-w-3xl" style={accentStyle}>
      <div className="grid md:grid-cols-[minmax(0,0.9fr)_1.1fr]">
        {/* Photo: fills the column — 240px on top on mobile, full-height left on desktop. */}
        <div
          className={`relative h-60 overflow-hidden rounded-t-xl md:h-full md:rounded-l-xl md:rounded-tr-none ${
            sig ? BORDER_CLASS[sig.border] : 'border border-border'
          }`}
        >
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
          {sig ? (
            <span className="absolute left-3 top-3 -rotate-6 rounded border-2 border-primary bg-background/80 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-primary">
              {sig.seal}
            </span>
          ) : null}
        </div>

        {/* Info */}
        <div className="px-6 pb-6 sm:p-8 md:pt-8">
          <div className="flex items-center gap-2 text-primary">
            {SignatureIcon ? <SignatureIcon size={18} /> : null}
            <p className="font-mono text-xs uppercase tracking-widest">{barber.specialty}</p>
          </div>
          <h3 id={labelId} className="mt-1 font-display text-3xl">
            {barber.name}
          </h3>

          <div className="mt-4 grid grid-cols-3 gap-3">
            <Tile label="Edad" value={barber.age ? `${barber.age}` : '—'} />
            <Tile
              label="Años de experiencia"
              value={barber.experienceYears != null ? `${barber.experienceYears}` : '—'}
            />
            <Tile label="Ciudad" value={barber.city ? barber.city.split(',')[0] : '—'} />
          </div>

          {barber.bio ? <p className="mt-5 text-foreground">{barber.bio}</p> : null}

          {barber.trajectory ? (
            <div className="mt-5">
              <p className="mb-1 font-mono text-xs uppercase tracking-wide text-primary">
                Trayectoria
              </p>
              <p className="text-sm text-muted">{barber.trajectory}</p>
            </div>
          ) : null}

          {barber.certifications?.length ? (
            <ul className="mt-5 space-y-1.5">
              {barber.certifications.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm text-muted">
                  <Check size={15} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
                  {c}
                </li>
              ))}
            </ul>
          ) : null}

          {/* Buttons in one line (desktop). On mobile the reserve button is fixed below. */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/#${SECTION_IDS.gallery}`}
              onClick={() => {
                window.dispatchEvent(new CustomEvent('select-cut', { detail: barber.id }))
                onClose()
              }}
              className={buttonClasses('secondary', 'whitespace-nowrap px-5 py-3 sm:flex-1')}
            >
              Ver sus cortes
            </Link>
            <ReserveButton
              barber={barber}
              className="hidden whitespace-nowrap px-5 py-3 sm:inline-flex sm:flex-[1.7]"
            />
          </div>
        </div>
      </div>

      {/* Mobile-only fixed reserve button */}
      <div className="sticky bottom-0 z-10 border-t border-border bg-surface/95 p-3 backdrop-blur sm:hidden">
        <ReserveButton barber={barber} className="w-full px-6 py-3" />
      </div>
    </ModalShell>
  )
}
