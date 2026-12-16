import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import GalleryShowcase, { type ShowcaseCut } from './GalleryShowcase'
import { SECTION_IDS } from './sections'

export default function Gallery() {
  const { barbers, services } = siteConfig

  const cuts: ShowcaseCut[] = barbers.flatMap((b) => {
    const fc = b.featuredCut
    const svc = fc && services.find((s) => s.id === fc.serviceId)
    if (!fc || !svc) return []
    return [
      {
        barberId: b.id,
        barberName: b.name,
        serviceId: svc.id,
        serviceName: svc.name,
        durationMinutes: svc.durationMinutes,
        priceCop: svc.priceCop,
        before: fc.before,
        after: fc.after,
      },
    ]
  })

  if (cuts.length === 0) return null

  return (
    <section id={SECTION_IDS.gallery} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <Reveal>
        <SectionHeading
          eyebrow="Galería"
          title="Cortes que marcan estilo"
          subtitle="Elige un barbero y desliza sobre la foto para ver el antes y el después de su mejor trabajo."
        />
      </Reveal>
      <div className="mt-12">
        <GalleryShowcase cuts={cuts} />
      </div>
    </section>
  )
}
