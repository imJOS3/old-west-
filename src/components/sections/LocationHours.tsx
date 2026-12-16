import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import LocationHoursClient from './LocationHoursClient'
import { SECTION_IDS } from './sections'

export default function LocationHours() {
  const { location, hours } = siteConfig

  return (
    <section id={SECTION_IDS.location} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <Reveal>
        <SectionHeading eyebrow="Ubicación y horario" title="Dónde encontrarnos" align="center" />
      </Reveal>
      <div className="mt-12">
        <LocationHoursClient location={location} hours={hours} />
      </div>
    </section>
  )
}
