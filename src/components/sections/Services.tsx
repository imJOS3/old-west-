import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import PhotoFrame from '@/components/PhotoFrame'
import BookingButton from '@/components/BookingButton'
import { formatCop } from '@/lib/format'
import { SECTION_IDS } from './sections'

export default function Services() {
  const { services } = siteConfig

  return (
    <section id={SECTION_IDS.services} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <Reveal>
        <SectionHeading
          eyebrow="Lo que incluye tu visita"
          title="Servicios y precios"
          subtitle="Elige el tuyo y agenda tu silla en menos de un minuto. Sin afanes y sin sorpresas."
        />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {services.map((service, i) => (
          <Reveal key={service.id} delay={i * 100}>
            <article
              className={`flex h-full flex-col overflow-hidden rounded-lg border bg-surface ${
                service.featured ? 'border-primary' : 'border-border'
              }`}
            >
              {service.image ? (
                <PhotoFrame
                  src={service.image}
                  alt={service.name}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  aspectClass="aspect-[16/9]"
                  className="rounded-none"
                />
              ) : null}

              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="font-display text-2xl">{service.name}</h3>
                  <span className="whitespace-nowrap rounded-md bg-primary px-2.5 py-1 font-mono text-xs text-background">
                    {service.durationMinutes} min
                  </span>
                </div>

                {service.featured ? (
                  <span className="mb-3 w-fit rounded-full border border-primary px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-primary">
                    Más pedido
                  </span>
                ) : null}

                <p className="mb-4 text-sm text-muted">{service.shortDescription}</p>

                {service.includes?.length ? (
                  <ul className="mb-6 space-y-1.5">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                  <span className="font-mono text-lg text-primary">
                    {formatCop(service.priceCop)}
                  </span>
                  <BookingButton
                    section="services"
                    serviceId={service.id}
                    className="px-4 py-2 text-xs"
                  >
                    Reservar este servicio
                  </BookingButton>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
