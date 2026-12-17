import { siteConfig } from '@/config/site'
import { zonedNow } from '@/lib/availability'
import { formatCop, formatDayMonth } from '@/lib/format'
import BookingButton from '@/components/BookingButton'

/**
 * Featured promotion band. Hides itself when there is no promo or once the
 * promo has expired (the home page uses ISR so this re-evaluates over time).
 */
export default function Promo() {
  const { promo, services, hours } = siteConfig
  if (!promo) return null

  const todayISO = zonedNow(new Date(), hours.timezone).dateISO
  if (promo.expiresAt < todayISO) return null

  const service = services.find((s) => s.id === promo.serviceId)
  if (!service) return null

  return (
    <section className="px-4 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-xl border border-primary bg-surface-alt p-6 sm:p-8">
          <div className="absolute left-0 top-0 h-1 w-full barber-stripe" aria-hidden="true" />
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">
                {promo.label}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl">{service.name}</h2>
              <p className="mt-2 max-w-md text-sm text-muted">{service.shortDescription}</p>
              <p className="mt-3 flex items-baseline gap-3">
                <span className="font-mono text-sm text-muted line-through">
                  {formatCop(service.priceCop)}
                </span>
                <span className="font-mono text-2xl text-primary">{formatCop(promo.priceCop)}</span>
              </p>
              <p className="mt-1 font-mono text-xs text-muted">
                Válido hasta el {formatDayMonth(promo.expiresAt)}
              </p>
            </div>
            <BookingButton
              section="promo"
              serviceId={service.id}
              promo
              className="shrink-0 px-6 py-3"
            >
              Aprovechar promo
            </BookingButton>
          </div>
        </div>
      </div>
    </section>
  )
}
