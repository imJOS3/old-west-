import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import PhotoFrame from '@/components/PhotoFrame'
import BookingButton from '@/components/BookingButton'
import { SECTION_IDS } from './sections'

const BLURB =
  'Diseñamos cada rincón para que tu visita sea parte de la experiencia: buena luz, buena música y la comodidad de sentirte en casa mientras te atendemos.'

export default function Venue() {
  const { venue } = siteConfig
  if (venue.length === 0) return null

  // One photo → feature layout (text + big photo). Several → grid.
  if (venue.length === 1) {
    const img = venue[0]
    return (
      <section id={SECTION_IDS.venue} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
        <Reveal>
          <div className="grid items-center gap-8 md:grid-cols-2">
            <PhotoFrame
              src={img.src}
              alt={img.alt}
              sizes="(min-width: 768px) 50vw, 100vw"
              aspectClass="aspect-[4/3]"
            />
            <div>
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
                El local
              </p>
              <h2 className="font-display text-3xl sm:text-4xl">Nuestro espacio</h2>
              <p className="mt-4 text-muted">{BLURB}</p>
              <div className="mt-6">
                <BookingButton section="venue" className="px-6 py-3">
                  Reserva tu cita
                </BookingButton>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    )
  }

  return (
    <section id={SECTION_IDS.venue} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <Reveal>
        <SectionHeading
          eyebrow="El local"
          title="Nuestro espacio"
          subtitle="Un lugar pensado para que tu visita sea parte de la experiencia."
        />
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {venue.map((img, i) => (
          <Reveal key={`${img.src}-${i}`} delay={i * 100}>
            <PhotoFrame
              src={img.src}
              alt={img.alt}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              aspectClass="aspect-[4/3]"
            />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
