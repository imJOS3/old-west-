import { defineSiteConfig } from './schema'

/**
 * ────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — the one file you edit to rebrand this template.
 * ────────────────────────────────────────────────────────────────────────────
 *
 * Every piece of business content (name, colours, fonts, services, prices,
 * barbers, hours, promo, testimonials, FAQ, location, social links, SEO) lives
 * here. No business text is hard-coded inside components. Change this file and
 * the whole landing page — copy AND styling — follows.
 *
 * Fields marked `TODO: replace` hold placeholder/example data you should swap
 * for the real barbershop's information before going live.
 *
 * See `src/config/examples/` for an alternative config and how to switch.
 */
export const siteConfig = defineSiteConfig({
  brand: {
    name: 'El Corte Barbería',
    logoText: 'El Corte',
    tagline: 'Tradición, oficio y carácter en cada corte.',
    colors: {
      primary: '#C9A227', // brass / gold — main CTA colour
      accent: '#A13D3D', // barber-pole red
      background: '#15110D', // ink
      text: '#F3EDE0', // parchment
      surface: '#221A14',
      surfaceAlt: '#2C2119',
      muted: '#A99880',
      border: '#3B2C22',
    },
    // Each value must be a font registered in `src/app/fonts.ts`.
    fonts: {
      display: 'Rye',
      body: 'Inter',
      script: 'Alex Brush',
      mono: 'IBM Plex Mono',
    },
  },

  contact: {
    whatsapp: '+573001234567', // TODO: replace with the real WhatsApp number (international format)
    phone: '+57 300 123 4567', // TODO: replace
    email: 'hola@elcortebarberia.co', // TODO: replace
    instagram: 'https://instagram.com/elcortebarberia', // TODO: replace
    tiktok: 'https://www.tiktok.com/@elcortebarberia', // TODO: replace
    facebook: 'https://facebook.com/elcortebarberia', // TODO: replace
  },

  location: {
    address: 'Calle 123 #45-67', // TODO: replace
    city: 'Bogotá',
    coordinates: { lat: 4.6533, lng: -74.0836 }, // TODO: replace with the real coordinates
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=4.6533,-74.0836', // TODO: replace
    mapEmbedUrl: 'https://www.google.com/maps?q=4.6533,-74.0836&z=15&output=embed', // TODO: replace
  },

  hours: {
    timezone: 'America/Bogota',
    slotMinutes: 30,
    week: {
      mon: [{ open: '09:00', close: '19:00' }],
      tue: [{ open: '09:00', close: '19:00' }],
      wed: [{ open: '09:00', close: '19:00' }],
      thu: [{ open: '09:00', close: '19:00' }],
      fri: [{ open: '09:00', close: '20:00' }],
      sat: [{ open: '09:00', close: '18:00' }],
      sun: [], // closed on Sundays
    },
    holidays: ['2026-12-25', '2027-01-01'], // TODO: replace with the shop's real holidays
  },

  hero: {
    headline: 'Luce tu mejor versión en cada corte',
    subheadline:
      'Barbería clásica en Bogotá. Reserva en segundos con tu barbero de confianza y vive la experiencia completa.',
    image: '/images/barberia-interior.jpg',
  },

  services: [
    {
      id: 'corte-clasico',
      name: 'Corte clásico',
      shortDescription: 'Corte a tijera y máquina, ajustado a tu estilo.',
      priceCop: 25000,
      durationMinutes: 20,
      featured: false,
      includes: ['Lavado y masaje capilar', 'Corte personalizado', 'Peinado final'],
      image: '/images/cortes/diseno-linea.jpg',
    },
    {
      id: 'fade-barba',
      name: 'Fade + Barba',
      shortDescription: 'El combo completo para un look impecable de pies a cabeza.',
      priceCop: 40000,
      durationMinutes: 35,
      featured: true,
      includes: ['Degradado de precisión', 'Barba perfilada con navaja', 'Toalla caliente'],
      image: '/images/cortes/fade-barba.jpg',
    },
    {
      id: 'afeitado-clasico',
      name: 'Afeitado clásico',
      shortDescription: 'El ritual tradicional de barbería, a la antigua.',
      priceCop: 22000,
      durationMinutes: 20,
      featured: false,
      includes: ['Toalla caliente', 'Afeitado con navaja', 'Loción after shave'],
      image: '/images/cortes/textura.jpg',
    },
    {
      id: 'diseno-lineas',
      name: 'Diseño y líneas',
      shortDescription: 'El detalle final que le da carácter a tu corte.',
      priceCop: 15000,
      durationMinutes: 15,
      featured: false,
      includes: ['Líneas de precisión', 'Diseños personalizados', 'Acabado con navaja'],
      image: '/images/barberos/carlos.jpg',
    },
  ],

  // Set to `null` to hide the promo section entirely. It also auto-hides after `expiresAt`.
  promo: {
    serviceId: 'fade-barba',
    label: 'Promo de temporada',
    priceCop: 34000, // TODO: replace with the real promotional price
    expiresAt: '2027-01-31', // TODO: replace
  },

  // TODO: replace the example bios/ages/trajectories below with real info.
  barbers: [
    {
      id: 'carlos',
      name: 'Carlos Rueda',
      specialty: 'Fade & barba',
      photo: '/images/barberos/carlos.jpg',
      instagram: 'https://instagram.com/elcortebarberia', // TODO: replace
      serviceIds: ['corte-clasico', 'fade-barba', 'afeitado-clasico'],
      age: 32,
      city: 'Cali, radicado en Bogotá',
      bio: 'Barbero de oficio desde los 18. Se obsesiona con los degradados de precisión y el perfilado de barba con navaja.',
      experienceYears: 14,
      trajectory:
        'Empezó en una barbería de barrio en Cali y se formó con maestros de la vieja escuela. Hoy lidera el equipo de El Corte y dicta talleres de fade.',
      certifications: [
        'Técnico en Barbería — Academia de Barberos',
        'Certificación en afeitado clásico con navaja',
        'Taller avanzado de degradados',
      ],
      signature: { accent: '#C9A227', border: 'fade', icon: 'razor', seal: 'El Preciso' },
      // TODO: replace with a real before/after pair of one of Carlos' cuts.
      featuredCut: {
        serviceId: 'fade-barba',
        before: {
          src: '/images/cortes/carlos-antes.jpg',
          alt: 'Antes: cabello y barba sin arreglar',
        },
        after: {
          src: '/images/cortes/carlos-despues.jpg',
          alt: 'Después: fade con barba perfilada',
        },
      },
    },
    {
      id: 'andres',
      name: 'Andrés Peña',
      specialty: 'Corte clásico',
      photo: '/images/barberos/andres.jpg',
      serviceIds: ['corte-clasico', 'afeitado-clasico'],
      age: 28,
      city: 'Tunja, radicado en Bogotá',
      bio: 'Amante del corte clásico y del detalle atemporal. Para él, cada corte es también una buena conversación.',
      experienceYears: 8,
      trajectory:
        'Formado en peluquería tradicional, perfeccionó la tijera y el ritual del afeitado con toalla caliente. Lo recomiendan por su trato cercano.',
      certifications: ['Diplomado en peluquería clásica', 'Curso de afeitado con navaja'],
      signature: { accent: '#A63D40', border: 'pole', icon: 'scissors', seal: 'El Clásico' },
      // TODO: replace with a real before/after pair of one of Andrés' cuts.
      featuredCut: {
        serviceId: 'corte-clasico',
        before: {
          src: '/images/cortes/andres-antes.jpg',
          alt: 'Antes: cabello largo y descuidado',
        },
        after: {
          src: '/images/cortes/andres-despues.jpg',
          alt: 'Después: corte clásico peinado y barba definida',
        },
      },
    },
    {
      id: 'miguel',
      name: 'Miguel Soto',
      specialty: 'Diseño y líneas',
      photo: '/images/cortes/diseno-linea.jpg', // TODO: replace with a real photo of Miguel
      serviceIds: ['corte-clasico', 'diseno-lineas', 'fade-barba'],
      age: 25,
      city: 'Pereira, radicado en Bogotá',
      bio: 'El más joven del equipo y el más atrevido: diseños, líneas y estilos urbanos que marcan tendencia.',
      experienceYears: 6,
      trajectory:
        'Autodidacta que creció viendo tutoriales y hoy compite en eventos de barbería. Especialista en diseños personalizados a navaja.',
      certifications: [
        '1er lugar — Batalla de Barberos 2024',
        'Curso de freestyle y diseño capilar',
      ],
      signature: { accent: '#C7703D', border: 'diagonal', icon: 'machine', seal: 'El Artista' },
      // TODO: replace with a real before/after pair of one of Miguel's cuts.
      featuredCut: {
        serviceId: 'diseno-lineas',
        before: {
          src: '/images/cortes/miguel-antes.jpg',
          alt: 'Antes: rizos largos sin forma',
        },
        after: {
          src: '/images/cortes/miguel-despues.jpg',
          alt: 'Después: degradado con línea diseñada',
        },
      },
    },
  ],

  // Photos of the shop space ("El local"). Shown as a carousel when there is
  // more than one. TODO: replace the placeholders with real photos of your local.
  venue: [
    {
      src: '/images/barberia-interior.jpg',
      alt: 'Interior de la barbería El Corte, con sillas clásicas y pared de ladrillo',
    },
    {
      src: '/images/cortes/pompadour.jpg',
      alt: 'Nuestra fila de sillas de barbero bajo luz cálida',
    },
    {
      src: '/images/cortes/fade-bajo.jpg',
      alt: 'Herramientas y productos listos para tu servicio',
    },
  ],

  // TODO: replace these example testimonials with real client reviews.
  testimonials: [
    {
      name: 'Juan P.',
      stars: 5,
      text: 'El mejor degradado que me han hecho. La barba quedó perfilada y me explicaron cómo mantenerla en casa.',
      date: '2026-09-28',
      service: 'Fade + Barba',
    },
    {
      name: 'Andrés M.',
      stars: 5,
      text: 'La toalla caliente y la navaja, de otra época. Una experiencia aparte, volveré cada mes.',
      date: '2026-09-19',
      service: 'Afeitado clásico',
    },
    {
      name: 'Sebastián R.',
      stars: 4,
      text: 'Las líneas quedaron muy limpias y justo como las pedí. Tuve que esperar un poco, pero valió la pena.',
      date: '2026-09-10',
      service: 'Diseño y líneas',
    },
    {
      name: 'Felipe G.',
      stars: 5,
      text: 'Reservé por el celular en un minuto y me atendieron puntual. Corte clásico impecable.',
      date: '2026-08-30',
      service: 'Corte clásico',
    },
  ],

  stats: {
    averageRating: 4.9, // TODO: replace
    clientsCount: 1200, // TODO: replace
  },

  features: [
    {
      icon: 'Scissors',
      title: 'Barberos expertos',
      description: 'Profesionales con años de oficio y técnica depurada en cada corte.',
    },
    {
      icon: 'Clock',
      title: 'Reserva en segundos',
      description: 'Agenda tu cita desde el celular, sin llamadas ni filas de espera.',
    },
    {
      icon: 'Sparkles',
      title: 'Experiencia completa',
      description: 'Toalla caliente, buena música y atención al detalle de principio a fin.',
    },
    {
      icon: 'MapPin',
      title: 'Fácil de llegar',
      description: 'En el corazón de Bogotá, con acceso cómodo y referencias claras.',
    },
  ],

  steps: [
    {
      title: 'Elige tu servicio',
      description:
        'Escoge el corte o combo que quieres y, si tienes barbero favorito, resérvalo con él.',
    },
    {
      title: 'Escoge tu hora',
      description: 'Mira la disponibilidad real del día y confirma en el horario que más te sirva.',
    },
    {
      title: 'Llega y relájate',
      description: 'Te esperamos en tu silla a la hora reservada. Sin filas, sin afanes.',
    },
  ],

  faq: [
    {
      question: '¿Necesito reservar o puedo llegar sin cita?',
      answer:
        'Puedes llegar sin cita, pero reservar te asegura silla a la hora que prefieras y evita esperas, sobre todo los fines de semana.',
    },
    {
      question: '¿Qué métodos de pago aceptan?',
      answer: 'Aceptamos efectivo, tarjetas y transferencias (Nequi y Daviplata).', // TODO: replace
    },
    {
      question: '¿Puedo cancelar o reprogramar mi cita?',
      answer:
        'Claro. Escríbenos por WhatsApp con anticipación y reprogramamos tu cita en el horario que más te convenga.',
    },
    {
      question: '¿Atienden niños?',
      answer:
        'Sí, atendemos a toda la familia. Para los más pequeños recomendamos reservar en horas de menos afluencia.',
    },
    {
      question: '¿Cuánto dura cada servicio?',
      answer:
        'Depende del servicio: desde 15 minutos para diseño y líneas hasta 35 para el combo de fade y barba. El tiempo estimado aparece en cada tarjeta.',
    },
  ],

  seo: {
    title: 'El Corte Barbería | Barbería clásica en Bogotá',
    description:
      'Barbería clásica en Bogotá. Reserva en segundos cortes, fade, barba y afeitado con navaja. Barberos expertos y atención al detalle.',
    siteUrl: 'https://el-corte-barberia.vercel.app', // TODO: replace with the real production URL
    ogImageAlt: 'El Corte Barbería — barbería clásica en Bogotá',
  },
})

export type { SiteConfig } from './schema'
