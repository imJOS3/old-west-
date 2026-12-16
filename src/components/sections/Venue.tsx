import { siteConfig } from '@/config/site'
import Reveal from '@/components/Reveal'
import PhotoFrame from '@/components/PhotoFrame'
import BookingButton from '@/components/BookingButton'
import VenueCarousel from './VenueCarousel'
import { SECTION_IDS } from './sections'

const BLURB =
  'Diseñamos cada rincón para que tu visita sea parte de la experiencia: buena luz, buena música y la comodidad de sentirte en casa mientras te atendemos.'

export default function Venue() {
  const { venue } = siteConfig
  if (venue.length === 0) return null

  return (
    <section id={SECTION_IDS.venue} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <Reveal>
        <div className="grid items-center gap-8 md:grid-cols-2">
          {/* One photo → static frame; several → carousel (same framed design). */}
          {venue.length > 1 ? (
            <VenueCarousel images={venue} />
          ) : (
            <PhotoFrame
              src={venue[0].src}
              alt={venue[0].alt}
              sizes="(min-width: 768px) 50vw, 100vw"
              aspectClass="aspect-[4/3]"
            />
          )}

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
