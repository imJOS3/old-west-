'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { MapPin, Navigation } from 'lucide-react'
import type { Hours, SiteLocation, WeekdayKey } from '@/config/schema'
import { getOpenState, zonedNow, weekdayKeyForDate } from '@/lib/availability'
import { useMounted } from '@/components/useMounted'

const DAY_LABELS: Record<WeekdayKey, string> = {
  mon: 'Lunes',
  tue: 'Martes',
  wed: 'Miércoles',
  thu: 'Jueves',
  fri: 'Viernes',
  sat: 'Sábado',
  sun: 'Domingo',
}

const DAY_ORDER: WeekdayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']

function formatIntervals(intervals: { open: string; close: string }[]): string {
  if (intervals.length === 0) return 'Cerrado'
  return intervals.map((i) => `${i.open} – ${i.close}`).join(' y ')
}

function weekdayNameFor(dateISO: string): string {
  return DAY_LABELS[weekdayKeyForDate(dateISO)]
}

/** Human-readable "open now / opens …" status in the shop timezone. */
function describeStatus(hours: Hours, now: Date): string {
  const state = getOpenState(hours, now)
  if (state.open) return `Abierto ahora · cierra a las ${state.closesAt}`
  if (state.nextOpen) {
    const { dayOffset, time, dateISO } = state.nextOpen
    const when =
      dayOffset === 0 ? 'hoy' : dayOffset === 1 ? 'mañana' : weekdayNameFor(dateISO).toLowerCase()
    return `Cerrado · abre ${when} a las ${time}`
  }
  return 'Cerrado por ahora'
}

export default function LocationHoursClient({
  location,
  hours,
}: {
  location: SiteLocation
  hours: Hours
}) {
  // Time-dependent UI is computed after mount to avoid hydration mismatches.
  const mounted = useMounted()
  const now = useMemo(() => (mounted ? new Date() : null), [mounted])

  const todayKey: WeekdayKey | null = now
    ? weekdayKeyForDate(zonedNow(now, hours.timezone).dateISO)
    : null
  const status = now ? describeStatus(hours, now) : null

  const [mapVisible, setMapVisible] = useState(false)
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = mapRef.current
    if (!node || mapVisible) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMapVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [mapVisible])

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <div className="mb-5 flex items-start gap-3">
          <MapPin className="mt-1 shrink-0 text-primary" size={22} aria-hidden="true" />
          <div>
            <p className="text-lg text-foreground">{location.address}</p>
            <p className="text-muted">{location.city}</p>
          </div>
        </div>

        {status ? (
          <p
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-sm"
            aria-live="polite"
          >
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                status.startsWith('Abierto') ? 'bg-green-500' : 'bg-accent'
              }`}
              aria-hidden="true"
            />
            {status}
          </p>
        ) : null}

        <a
          href={location.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wide text-background transition-transform hover:scale-[1.03] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Navigation size={16} aria-hidden="true" />
          Cómo llegar
        </a>

        <table className="w-full max-w-sm border-collapse text-sm">
          <caption className="sr-only">Horario semanal</caption>
          <tbody>
            {DAY_ORDER.map((key) => {
              const isToday = key === todayKey
              return (
                <tr
                  key={key}
                  className={`border-b border-border ${isToday ? 'text-primary' : 'text-foreground'}`}
                >
                  <th
                    scope="row"
                    className="py-2 text-left font-normal"
                    aria-current={isToday ? 'date' : undefined}
                  >
                    {DAY_LABELS[key]}
                    {isToday ? <span className="ml-2 font-mono text-xs">(hoy)</span> : null}
                  </th>
                  <td className="py-2 text-right font-mono text-muted">
                    {formatIntervals(hours.week[key])}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
        <p className="mt-2 font-mono text-xs text-muted">Horario en hora de Colombia (Bogotá).</p>
      </div>

      <div
        ref={mapRef}
        className="min-h-[320px] overflow-hidden rounded-lg border border-border bg-surface"
      >
        {mapVisible ? (
          <iframe
            src={location.mapEmbedUrl}
            title={`Mapa de ${location.address}, ${location.city}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[320px] w-full"
          />
        ) : (
          <div className="flex h-full min-h-[320px] items-center justify-center text-muted">
            <MapPin size={28} aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  )
}
