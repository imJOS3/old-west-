import { defineSiteConfig } from '../schema'

/**
 * Example alternative configuration — "Barbería Norte".
 *
 * A second brand with different colours, fonts, services and copy, to show the
 * template adapts to any barbershop by editing config only. See
 * `src/config/examples/README.md` for how to activate it.
 *
 * (Reuses the repo's placeholder images so it renders out of the box.)
 */
export const barberiaNorteConfig = defineSiteConfig({
  brand: {
    name: 'Barbería Norte',
    logoText: 'Norte',
    tagline: 'Estilo moderno, técnica de barbería.',
    colors: {
      primary: '#E08A3C', // warm copper
      accent: '#2DA9A0', // teal
      background: '#0F1416',
      text: '#EDF0F0',
      surface: '#161C1F',
      surfaceAlt: '#1E262A',
      muted: '#8FA0A3',
      border: '#2A3337',
    },
    fonts: {
      display: 'Oswald',
      body: 'Poppins',
      script: 'Dancing Script',
      mono: 'IBM Plex Mono',
    },
  },

  contact: {
    whatsapp: '+573009998877', // TODO: replace
    phone: '+57 300 999 8877', // TODO: replace
    email: 'hola@barberianorte.co', // TODO: replace
    instagram: 'https://instagram.com/barberianorte', // TODO: replace
    tiktok: 'https://www.tiktok.com/@barberianorte', // TODO: replace
  },

  location: {
    address: 'Carrera 43A #7-50', // TODO: replace
    city: 'Medellín',
    coordinates: { lat: 6.2089, lng: -75.5712 }, // TODO: replace
    googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=6.2089,-75.5712',
    mapEmbedUrl: 'https://www.google.com/maps?q=6.2089,-75.5712&z=15&output=embed',
  },

  hours: {
    timezone: 'America/Bogota',
    slotMinutes: 30,
    week: {
      mon: [{ open: '10:00', close: '20:00' }],
      tue: [{ open: '10:00', close: '20:00' }],
      wed: [{ open: '10:00', close: '20:00' }],
      thu: [{ open: '10:00', close: '20:00' }],
      fri: [{ open: '10:00', close: '21:00' }],
      sat: [{ open: '09:00', close: '19:00' }],
      sun: [{ open: '10:00', close: '15:00' }],
    },
    holidays: ['2026-12-25', '2027-01-01'],
  },

  hero: {
    headline: 'Tu estilo, afinado al detalle',
    subheadline:
      'Barbería moderna en Medellín. Reserva en segundos y déjalo en manos de nuestros barberos.',
    image: '/images/barberia-interior.jpg',
  },

  services: [
    {
      id: 'corte-fade',
      name: 'Corte Fade',
      shortDescription: 'Degradado limpio y preciso, a tu medida.',
      priceCop: 30000,
      durationMinutes: 30,
      featured: true,
      includes: ['Asesoría de estilo', 'Degradado a máquina y navaja', 'Peinado final'],
      image: '/images/cortes/fade-bajo.jpg',
    },
    {
      id: 'barba-ritual',
      name: 'Ritual de Barba',
      shortDescription: 'Toalla caliente, navaja y aceites para una barba perfecta.',
      priceCop: 28000,
      durationMinutes: 25,
      featured: false,
      includes: ['Toalla caliente', 'Perfilado con navaja', 'Aceite e hidratación'],
      image: '/images/cortes/fade-barba.jpg',
    },
    {
      id: 'corte-tijera',
      name: 'Corte a Tijera',
      shortDescription: 'Trabajo artesanal para looks con textura y movimiento.',
      priceCop: 35000,
      durationMinutes: 35,
      featured: false,
      includes: ['Corte 100% a tijera', 'Texturizado', 'Peinado final'],
      image: '/images/cortes/textura.jpg',
    },
    {
      id: 'cejas-detalle',
      name: 'Perfilado de Cejas',
      shortDescription: 'El detalle que enmarca la mirada.',
      priceCop: 10000,
      durationMinutes: 10,
      featured: false,
      image: '/images/cortes/diseno-linea.jpg',
    },
  ],

  promo: {
    serviceId: 'barba-ritual',
    label: 'Semana de la barba',
    priceCop: 22000,
    expiresAt: '2027-02-28',
  },

  barbers: [
    {
      id: 'daniel',
      name: 'Daniel Ruiz',
      specialty: 'Fades & texturizados',
      photo: '/images/barberos/carlos.jpg',
      serviceIds: ['corte-fade', 'corte-tijera', 'cejas-detalle'],
    },
    {
      id: 'tomas',
      name: 'Tomás Gil',
      specialty: 'Barba & navaja',
      photo: '/images/barberos/miguel.jpg',
      serviceIds: ['barba-ritual', 'corte-fade', 'cejas-detalle'],
    },
  ],

  gallery: [
    { src: '/images/cortes/fade-bajo.jpg', alt: 'Corte fade limpio' },
    { src: '/images/cortes/pompadour.jpg', alt: 'Pompadour con textura' },
    { src: '/images/cortes/clasico-raya.jpg', alt: 'Corte con raya marcada' },
    { src: '/images/cortes/textura.jpg', alt: 'Textura natural' },
  ],

  venue: [{ src: '/images/barberia-interior.jpg', alt: 'Interior de Barbería Norte' }],

  testimonials: [
    {
      name: 'Camilo A.',
      stars: 5,
      text: 'Ambiente moderno y un fade impecable. Reservar por WhatsApp fue facilísimo.',
      date: '2026-10-05',
      service: 'Corte Fade',
    },
    {
      name: 'David L.',
      stars: 5,
      text: 'El ritual de barba es otro nivel. Salí como nuevo.',
      date: '2026-09-22',
      service: 'Ritual de Barba',
    },
    {
      name: 'Nicolás P.',
      stars: 4,
      text: 'Muy buen corte a tijera, justo lo que quería. Repito seguro.',
      date: '2026-09-15',
      service: 'Corte a Tijera',
    },
  ],

  stats: {
    averageRating: 4.8,
    clientsCount: 850,
  },

  features: [
    { icon: 'Zap', title: 'Rápido y puntual', description: 'Reservas en segundos y sin esperas.' },
    {
      icon: 'Award',
      title: 'Barberos premiados',
      description: 'Técnica actual y tendencias al día.',
    },
    {
      icon: 'Gem',
      title: 'Productos premium',
      description: 'Cuidado de primera para tu cabello y barba.',
    },
    {
      icon: 'MapPin',
      title: 'Zona céntrica',
      description: 'Fácil acceso en el corazón de la ciudad.',
    },
  ],

  steps: [
    { title: 'Elige tu servicio', description: 'Corte, barba o ambos: tú decides.' },
    { title: 'Escoge tu hora', description: 'Disponibilidad real, al instante.' },
    { title: 'Llega y disfruta', description: 'Te esperamos puntual en tu silla.' },
  ],

  faq: [
    {
      question: '¿Necesito reservar?',
      answer:
        'Recomendamos reservar para asegurar tu horario, aunque también atendemos sin cita según disponibilidad.',
    },
    {
      question: '¿Qué medios de pago aceptan?',
      answer: 'Efectivo, tarjetas y transferencias.',
    },
    {
      question: '¿Puedo cambiar mi cita?',
      answer: 'Sí, escríbenos por WhatsApp y la reprogramamos sin problema.',
    },
  ],

  seo: {
    title: 'Barbería Norte | Barbería moderna en Medellín',
    description:
      'Barbería moderna en Medellín. Reserva cortes fade, ritual de barba y corte a tijera con barberos expertos.',
    siteUrl: 'https://barberia-norte.vercel.app', // TODO: replace
    ogImageAlt: 'Barbería Norte — barbería moderna en Medellín',
  },
})
