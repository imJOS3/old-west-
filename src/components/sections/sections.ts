/** Anchor ids shared between the navbar links and the page sections. */
export const SECTION_IDS = {
  hero: 'inicio',
  services: 'servicios',
  team: 'equipo',
  gallery: 'galeria',
  venue: 'el-local',
  howItWorks: 'como-funciona',
  testimonials: 'resenas',
  location: 'ubicacion',
  faq: 'preguntas',
} as const

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS]

/**
 * Navbar/footer links, in order. They point to `/#section` (home + anchor) so
 * they work from any route (e.g. `/reservar`), not only from the home page.
 */
export const NAV_LINKS: { label: string; href: string }[] = [
  { label: 'Servicios', href: `/#${SECTION_IDS.services}` },
  { label: 'Equipo', href: `/#${SECTION_IDS.team}` },
  { label: 'Cortes', href: `/#${SECTION_IDS.gallery}` },
  { label: 'El local', href: `/#${SECTION_IDS.venue}` },
  { label: 'Reseñas', href: `/#${SECTION_IDS.testimonials}` },
  { label: 'Ubicación', href: `/#${SECTION_IDS.location}` },
]
