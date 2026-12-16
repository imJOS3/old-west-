import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import GalleryGrid from './GalleryGrid'
import { SECTION_IDS } from './sections'

export default function Gallery() {
  const { gallery } = siteConfig
  if (gallery.length === 0) return null

  return (
    <section id={SECTION_IDS.gallery} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <Reveal>
        <SectionHeading
          eyebrow="Galería"
          title="Cortes que marcan estilo"
          subtitle="Trabajos reales de nuestro equipo. Toca una imagen para verla en grande o desliza el comparador antes/después."
        />
      </Reveal>
      <div className="mt-12">
        <GalleryGrid items={gallery} />
      </div>
    </section>
  )
}
