/** Anchor ids shared between the navbar links and the page sections. */
export const SECTION_IDS = {
  hero: 'inicio',
  services: 'servicios',
  team: 'equipo',
  gallery: 'galeria',
  howItWorks: 'como-funciona',
  testimonials: 'resenas',
  location: 'ubicacion',
  faq: 'preguntas',
} as const

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS]

/** Navbar anchor links, in order. */
export const NAV_LINKS: { label: string; href: string }[] = [
  { label: 'Servicios', href: `#${SECTION_IDS.services}` },
  { label: 'Equipo', href: `#${SECTION_IDS.team}` },
  { label: 'Galería', href: `#${SECTION_IDS.gallery}` },
  { label: 'Reseñas', href: `#${SECTION_IDS.testimonials}` },
  { label: 'Ubicación', href: `#${SECTION_IDS.location}` },
]
