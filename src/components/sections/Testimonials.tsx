import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import { formatRating, formatCount } from '@/lib/format'
import TestimonialsCarousel from './TestimonialsCarousel'
import { SECTION_IDS } from './sections'

export default function Testimonials() {
  const { testimonials, stats } = siteConfig
  if (testimonials.length === 0) return null

  return (
    <section
      id={SECTION_IDS.testimonials}
      className="border-y border-border bg-surface/40 px-4 py-16"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Reseñas"
            title="Lo que dicen nuestros clientes"
            subtitle={`${formatRating(stats.averageRating)} de 5 en promedio · +${formatCount(
              stats.clientsCount,
            )} clientes atendidos`}
          />
        </Reveal>
        <div className="mt-12">
          <TestimonialsCarousel items={testimonials} />
        </div>
      </div>
    </section>
  )
}
