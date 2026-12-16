import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import PhotoFrame from '@/components/PhotoFrame'
import BookingButton from '@/components/BookingButton'
import { InstagramIcon } from '@/components/BrandIcons'
import { SECTION_IDS } from './sections'

function initials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export default function Team() {
  const { barbers } = siteConfig

  return (
    <section id={SECTION_IDS.team} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <Reveal>
        <SectionHeading eyebrow="Nuestro equipo" title="Agenda con tu barbero" />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {barbers.map((barber, i) => {
          const firstName = barber.name.split(' ')[0]
          return (
            <Reveal key={barber.id} delay={i * 120}>
              <div className="flex h-full flex-col">
                {barber.photo ? (
                  <PhotoFrame
                    src={barber.photo}
                    alt={barber.name}
                    sizes="(min-width: 768px) 30vw, 90vw"
                    aspectClass="aspect-[4/5]"
                  />
                ) : (
                  <div className="flex aspect-[4/5] items-center justify-center rounded-lg border border-border bg-surface-alt">
                    <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent font-display text-2xl text-foreground">
                      {initials(barber.name)}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col border border-t-0 border-border bg-surface p-5">
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl">{barber.name}</h3>
                    {barber.instagram ? (
                      <a
                        href={barber.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Instagram de ${barber.name}`}
                        className="text-muted transition-colors hover:text-primary"
                      >
                        <InstagramIcon size={20} />
                      </a>
                    ) : null}
                  </div>
                  <p className="mb-4 text-sm text-muted">{barber.specialty}</p>
                  <BookingButton
                    section="team"
                    barberId={barber.id}
                    className="mt-auto w-full py-2.5 text-xs"
                  >
                    Reservar con {firstName}
                  </BookingButton>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        ¿Sin preferencia?{' '}
        <a
          href={`#${SECTION_IDS.services}`}
          className="text-primary underline-offset-4 hover:underline"
        >
          Reserva con cualquier barbero disponible
        </a>
        .
      </p>
    </section>
  )
}
