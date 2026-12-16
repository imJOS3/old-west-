'use client'

import { useMemo, useState } from 'react'
import { track } from '@vercel/analytics'
import { Check, ChevronLeft } from 'lucide-react'
import type { Hours } from '@/config/schema'
import { upcomingOpenDates, availableSlots } from '@/lib/availability'
import { buildBookingWhatsappUrl, type BookingDetails } from '@/lib/whatsapp'
import { buildIcsDataUrl, zonedTimeToUtc } from '@/lib/ics'
import { capitalize, formatCop, formatDateLong, formatDateShort } from '@/lib/format'
import { buttonClasses } from '@/components/ui'
import { useMounted } from '@/components/useMounted'
import { submitBooking } from '@/app/reservar/actions'

export type ServiceLite = {
  id: string
  name: string
  priceCop: number
  durationMinutes: number
}
export type BarberLite = { id: string; name: string; serviceIds: string[] }

type BookingFlowProps = {
  services: ServiceLite[]
  barbers: BarberLite[]
  hours: Hours
  whatsappNumber: string
  brandName: string
  locationLabel: string
  initialServiceId?: string
  initialBarberId?: string
  /** When set and the chosen service matches, show/send the promotional price. */
  promoServiceId?: string
  promoPriceCop?: number
}

const STEP_LABELS = ['Servicio', 'Barbero', 'Fecha', 'Hora', 'Tus datos']

export default function BookingFlow({
  services,
  barbers,
  hours,
  whatsappNumber,
  brandName,
  locationLabel,
  initialServiceId,
  initialBarberId,
  promoServiceId,
  promoPriceCop,
}: BookingFlowProps) {
  const validInitialService = services.find((s) => s.id === initialServiceId)?.id
  const validInitialBarber = barbers.find((b) => b.id === initialBarberId)?.id

  const [serviceId, setServiceId] = useState<string | null>(validInitialService ?? null)
  const [barber, setBarber] = useState<string | 'any' | null>(validInitialBarber ?? null)
  const [dateISO, setDateISO] = useState<string | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [website, setWebsite] = useState('') // honeypot
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  // Start at the first step the preselection hasn't already answered.
  const [step, setStep] = useState(() => {
    if (validInitialService && validInitialBarber) return 2
    if (validInitialService) return 1
    return 0
  })

  // Availability depends on the current time; compute it only on the client
  // (after mount), avoiding hydration mismatches.
  const mounted = useMounted()
  const now = useMemo(() => (mounted ? new Date() : null), [mounted])

  const service = services.find((s) => s.id === serviceId) ?? null

  // Promotional price, only when the chosen service is the one on promo.
  const promoPrice =
    service && promoServiceId === service.id && promoPriceCop != null ? promoPriceCop : null
  const priceLabel =
    promoPrice != null && service
      ? `${formatCop(promoPrice)} (antes ${formatCop(service.priceCop)})`
      : null

  const eligibleBarbers = useMemo(
    () =>
      serviceId
        ? barbers.filter((b) => b.serviceIds.length === 0 || b.serviceIds.includes(serviceId))
        : barbers,
    [barbers, serviceId],
  )

  const dates = useMemo(() => (now ? upcomingOpenDates(hours, now, 14) : []), [now, hours])
  const slots = useMemo(
    () =>
      now && service && dateISO
        ? availableSlots({ hours, durationMinutes: service.durationMinutes, dateISO, now })
        : [],
    [now, service, dateISO, hours],
  )

  const barberName =
    barber && barber !== 'any' ? (barbers.find((b) => b.id === barber)?.name ?? null) : null

  function selectService(id: string) {
    setServiceId(id)
    // Reset a barber that doesn't offer the new service.
    if (barber && barber !== 'any') {
      const b = barbers.find((x) => x.id === barber)
      if (b && b.serviceIds.length > 0 && !b.serviceIds.includes(id)) setBarber(null)
    }
    setDateISO(null)
    setTime(null)
    setStep(1)
  }

  function selectBarber(value: string | 'any') {
    setBarber(value)
    setDateISO(null)
    setTime(null)
    setStep(2)
  }

  function selectDate(value: string) {
    setDateISO(value)
    setTime(null)
    setStep(3)
  }

  function selectTime(value: string) {
    setTime(value)
    setStep(4)
  }

  const phoneDigits = phone.replace(/\D/g, '')
  const detailsValid = name.trim().length >= 2 && phoneDigits.length >= 7

  function handleConfirm() {
    if (!service || !dateISO || !time || barber === null) {
      setError('Completa todos los pasos antes de confirmar.')
      return
    }
    if (!detailsValid) {
      setError('Escribe tu nombre y un teléfono válido.')
      return
    }
    setError('')

    const details: BookingDetails = {
      serviceName: service.name,
      barberName,
      dateLabel: formatDateLong(dateISO),
      time,
      customerName: name.trim(),
      phone: phone.trim(),
      priceLabel: priceLabel ?? undefined,
    }

    // Open WhatsApp synchronously (within the click) so it isn't popup-blocked.
    const url = buildBookingWhatsappUrl(whatsappNumber, details)
    track('submit_reserva', { service: service.id, barber: barber })
    window.open(url, '_blank', 'noopener,noreferrer')

    // Fire-and-forget optional email notification.
    void submitBooking({ ...details, website })

    setDone(true)
  }

  function reset() {
    setServiceId(null)
    setBarber(null)
    setDateISO(null)
    setTime(null)
    setName('')
    setPhone('')
    setDone(false)
    setError('')
    setStep(0)
  }

  if (done && service && dateISO && time) {
    return (
      <Confirmation
        service={service}
        barberName={barberName}
        dateISO={dateISO}
        time={time}
        name={name.trim()}
        phone={phone.trim()}
        whatsappNumber={whatsappNumber}
        brandName={brandName}
        locationLabel={locationLabel}
        timezone={hours.timezone}
        priceLabel={priceLabel}
        onReset={reset}
      />
    )
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Stepper current={step} maxReached={step} onJump={setStep} />

      <div className="mt-8 rounded-xl border border-border bg-surface p-6 sm:p-8">
        {/* Step 0 — service */}
        {step === 0 ? (
          <Step title="¿Qué servicio quieres?">
            <div className="grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectService(s.id)}
                  aria-pressed={serviceId === s.id}
                  className={`rounded-lg border p-4 text-left transition hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    serviceId === s.id ? 'border-primary bg-surface-alt' : 'border-border'
                  }`}
                >
                  <span className="block font-display text-lg">{s.name}</span>
                  <span className="mt-1 block font-mono text-sm text-muted">
                    {s.durationMinutes} min · {formatCop(s.priceCop)}
                  </span>
                </button>
              ))}
            </div>
          </Step>
        ) : null}

        {/* Step 1 — barber */}
        {step === 1 ? (
          <Step title="¿Con quién quieres tu cita?">
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => selectBarber('any')}
                aria-pressed={barber === 'any'}
                className={`rounded-lg border p-4 text-left transition hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  barber === 'any' ? 'border-primary bg-surface-alt' : 'border-border'
                }`}
              >
                <span className="block font-display text-lg">Cualquiera</span>
                <span className="mt-1 block text-sm text-muted">El primer barbero disponible</span>
              </button>
              {eligibleBarbers.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => selectBarber(b.id)}
                  aria-pressed={barber === b.id}
                  className={`rounded-lg border p-4 text-left transition hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    barber === b.id ? 'border-primary bg-surface-alt' : 'border-border'
                  }`}
                >
                  <span className="block font-display text-lg">{b.name}</span>
                </button>
              ))}
            </div>
          </Step>
        ) : null}

        {/* Step 2 — date */}
        {step === 2 ? (
          <Step title="Elige el día">
            {!now ? (
              <p className="text-muted">Cargando disponibilidad…</p>
            ) : dates.length === 0 ? (
              <p className="text-muted">No hay días disponibles por ahora.</p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {dates.map((d) => (
                  <button
                    key={d}
                    type="button"
                    data-testid="booking-date"
                    onClick={() => selectDate(d)}
                    aria-pressed={dateISO === d}
                    className={`rounded-lg border p-3 font-mono text-sm transition hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      dateISO === d ? 'border-primary bg-surface-alt' : 'border-border'
                    }`}
                  >
                    {capitalize(formatDateShort(d))}
                  </button>
                ))}
              </div>
            )}
          </Step>
        ) : null}

        {/* Step 3 — time */}
        {step === 3 ? (
          <Step title="Elige la hora">
            {!now ? (
              <p className="text-muted">Cargando horarios…</p>
            ) : slots.length === 0 ? (
              <p className="text-muted">
                No quedan horarios para ese día.{' '}
                <button type="button" onClick={() => setStep(2)} className="text-primary underline">
                  Elegir otro día
                </button>
                .
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {slots.map((t) => (
                  <button
                    key={t}
                    type="button"
                    data-testid="booking-time"
                    onClick={() => selectTime(t)}
                    aria-pressed={time === t}
                    className={`rounded-md border py-2 font-mono text-sm transition hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      time === t ? 'border-primary bg-primary text-background' : 'border-border'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}
          </Step>
        ) : null}

        {/* Step 4 — details */}
        {step === 4 ? (
          <Step title="Tus datos">
            {service && dateISO && time ? (
              <p className="mb-5 rounded-lg border border-border bg-surface-alt p-4 text-sm text-muted">
                <span className="text-foreground">{service.name}</span>
                {' · '}
                {barberName ?? 'Cualquier barbero'}
                <br />
                <span className="text-foreground">{capitalize(formatDateLong(dateISO))}</span> a
                las{' '}
                <span className="text-foreground">{time}</span>
              </p>
            ) : null}

            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleConfirm()
              }}
              noValidate
            >
              <div className="mb-4">
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-muted"
                >
                  Tu nombre
                </label>
                <input
                  id="booking-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoComplete="name"
                  maxLength={80}
                  className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Ej. Juan Pérez"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="booking-phone"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-muted"
                >
                  Teléfono (WhatsApp)
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  maxLength={30}
                  className="w-full rounded-md border border-border bg-background px-3 py-2.5 text-foreground placeholder:text-muted focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  placeholder="Ej. 300 123 4567"
                />
              </div>

              {/* Honeypot: hidden from users, catches bots. */}
              <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="booking-website">No llenar</label>
                <input
                  id="booking-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {error ? (
                <p
                  role="alert"
                  className="mb-4 border-l-4 border-accent bg-accent/20 px-3 py-2 text-sm"
                >
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                data-testid="confirm-whatsapp"
                className={buttonClasses('primary', 'w-full py-3')}
              >
                Confirmar por WhatsApp
              </button>
              <p className="mt-3 text-center text-xs text-muted">
                Te llevaremos a WhatsApp con el mensaje listo para enviar.
              </p>
            </form>
          </Step>
        ) : null}

        {step > 0 && !done ? (
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="mt-6 inline-flex items-center gap-1 font-mono text-sm text-muted transition hover:text-foreground"
          >
            <ChevronLeft size={16} /> Atrás
          </button>
        ) : null}
      </div>
    </div>
  )
}

function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-5 font-display text-2xl">{title}</h2>
      {children}
    </div>
  )
}

function Stepper({
  current,
  maxReached,
  onJump,
}: {
  current: number
  maxReached: number
  onJump: (step: number) => void
}) {
  return (
    <ol className="flex items-center justify-between gap-1" aria-label="Progreso de la reserva">
      {STEP_LABELS.map((label, i) => {
        const state = i < current ? 'done' : i === current ? 'current' : 'todo'
        const reachable = i <= maxReached
        return (
          <li key={label} className="flex flex-1 flex-col items-center gap-1">
            <button
              type="button"
              disabled={!reachable}
              onClick={() => reachable && onJump(i)}
              aria-current={state === 'current' ? 'step' : undefined}
              className={`flex h-8 w-8 items-center justify-center rounded-full border font-mono text-xs transition ${
                state === 'done'
                  ? 'border-primary bg-primary text-background'
                  : state === 'current'
                    ? 'border-primary text-primary'
                    : 'border-border text-muted'
              } ${reachable ? 'cursor-pointer' : 'cursor-not-allowed'}`}
            >
              {state === 'done' ? <Check size={14} /> : i + 1}
            </button>
            <span
              className={`hidden text-[10px] sm:block ${state === 'todo' ? 'text-muted' : 'text-foreground'}`}
            >
              {label}
            </span>
          </li>
        )
      })}
    </ol>
  )
}

function Confirmation({
  service,
  barberName,
  dateISO,
  time,
  name,
  phone,
  whatsappNumber,
  brandName,
  locationLabel,
  timezone,
  priceLabel,
  onReset,
}: {
  service: ServiceLite
  barberName: string | null
  dateISO: string
  time: string
  name: string
  phone: string
  whatsappNumber: string
  brandName: string
  locationLabel: string
  timezone: string
  priceLabel: string | null
  onReset: () => void
}) {
  const details: BookingDetails = {
    serviceName: service.name,
    barberName,
    dateLabel: formatDateLong(dateISO),
    time,
    customerName: name,
    phone,
    priceLabel: priceLabel ?? undefined,
  }
  const whatsappUrl = buildBookingWhatsappUrl(whatsappNumber, details)
  const icsUrl = buildIcsDataUrl({
    title: `Reserva — ${service.name} · ${brandName}`,
    description: `Cita en ${brandName} con ${barberName ?? 'cualquier barbero disponible'}. Cliente: ${name} (${phone}).`,
    location: locationLabel,
    start: zonedTimeToUtc(dateISO, time, timezone),
    durationMinutes: service.durationMinutes,
  })

  return (
    <div className="mx-auto max-w-xl text-center">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-primary text-primary">
        <Check size={30} />
      </div>
      <h2 className="font-display text-3xl">¡Casi listo!</h2>
      <p className="mt-3 text-muted">
        Abrimos WhatsApp con tu reserva. Envía el mensaje para que la confirmemos. Si no se abrió,
        usa el botón de abajo.
      </p>

      <div className="mt-6 rounded-xl border border-border bg-surface p-6 text-left">
        <dl className="space-y-2 text-sm">
          <Row
            label="Servicio"
            value={`${service.name} · ${priceLabel ?? formatCop(service.priceCop)}`}
          />
          <Row label="Barbero" value={barberName ?? 'Cualquier barbero disponible'} />
          <Row label="Fecha" value={capitalize(formatDateLong(dateISO))} />
          <Row label="Hora" value={time} />
          <Row label="A nombre de" value={`${name} · ${phone}`} />
        </dl>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="whatsapp-link"
          className={buttonClasses('primary', 'px-6 py-3')}
        >
          Enviar por WhatsApp
        </a>
        <a href={icsUrl} download="reserva.ics" className={buttonClasses('secondary', 'px-6 py-3')}>
          Agregar a mi calendario
        </a>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mt-6 font-mono text-sm text-muted underline-offset-4 transition hover:text-foreground hover:underline"
      >
        Hacer otra reserva
      </button>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border pb-2 last:border-0">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right text-foreground">{value}</dd>
    </div>
  )
}
