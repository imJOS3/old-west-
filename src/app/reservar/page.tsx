import type { Metadata } from 'next'
import { siteConfig } from '@/config/site'
import BookingFlow from '@/components/booking/BookingFlow'

export const metadata: Metadata = {
  title: 'Reservar cita',
  description: `Reserva tu cita en ${siteConfig.brand.name}: elige servicio, barbero, día y hora en pocos pasos.`,
}

export default async function ReservarPage({
  searchParams,
}: {
  searchParams: Promise<{ servicio?: string; barbero?: string }>
}) {
  const { servicio, barbero } = await searchParams
  const { services, barbers, hours, contact, brand, location } = siteConfig

  return (
    <main className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <header className="mb-10 text-center">
        <p className="font-script text-2xl text-primary">Reserva tu cita</p>
        <h1 className="font-display text-4xl sm:text-5xl">Agenda en {brand.name}</h1>
        <p className="mx-auto mt-3 max-w-lg text-muted">
          Elige servicio, barbero, día y hora. Te llevamos a WhatsApp con el mensaje listo para
          confirmar.
        </p>
      </header>

      <BookingFlow
        services={services.map((s) => ({
          id: s.id,
          name: s.name,
          priceCop: s.priceCop,
          durationMinutes: s.durationMinutes,
        }))}
        barbers={barbers.map((b) => ({ id: b.id, name: b.name, serviceIds: b.serviceIds }))}
        hours={hours}
        whatsappNumber={contact.whatsapp}
        brandName={brand.name}
        locationLabel={`${location.address}, ${location.city}`}
        initialServiceId={servicio}
        initialBarberId={barbero}
      />
    </main>
  )
}
