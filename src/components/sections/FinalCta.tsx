import { siteConfig } from '@/config/site'
import Reveal from '@/components/Reveal'
import BookingButton from '@/components/BookingButton'

export default function FinalCta() {
  const { brand } = siteConfig

  return (
    <section className="px-4 py-16">
      <Reveal>
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-xl border border-primary bg-surface-alt p-10 text-center">
          <div className="absolute left-0 top-0 h-1 w-full barber-stripe" aria-hidden="true" />
          <h2 className="font-display text-3xl sm:text-4xl">¿Listo para tu próximo corte?</h2>
          <p className="mx-auto mt-3 max-w-md text-muted">
            Tu silla te está esperando en {brand.name}. Agenda ahora y asegura tu horario antes de
            que se llene la semana.
          </p>
          <div className="mt-8 flex justify-center">
            <BookingButton section="final-cta" className="px-8 py-3">
              Reserva tu cita
            </BookingButton>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
