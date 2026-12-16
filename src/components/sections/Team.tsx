import { siteConfig } from '@/config/site'
import SectionHeading from '@/components/SectionHeading'
import Reveal from '@/components/Reveal'
import TeamClient from './TeamClient'
import type { BarberProfile } from './BarberModal'
import { SECTION_IDS } from './sections'

export default function Team() {
  const profiles: BarberProfile[] = siteConfig.barbers.map((b) => ({
    id: b.id,
    name: b.name,
    specialty: b.specialty,
    photo: b.photo,
    instagram: b.instagram,
    age: b.age,
    city: b.city,
    bio: b.bio,
    experienceYears: b.experienceYears,
    trajectory: b.trajectory,
    certifications: b.certifications,
    signature: b.signature,
  }))

  return (
    <section id={SECTION_IDS.team} className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16">
      <Reveal>
        <SectionHeading eyebrow="Nuestro equipo" title="Agenda con tu barbero" />
      </Reveal>

      <div className="mt-12">
        <TeamClient barbers={profiles} />
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        ¿Sin preferencia?{' '}
        <a
          href={`/#${SECTION_IDS.services}`}
          className="text-primary underline-offset-4 hover:underline"
        >
          Reserva con cualquier barbero disponible
        </a>
        .
      </p>
    </section>
  )
}
