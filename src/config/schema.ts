import { z } from 'zod'

/**
 * Validation schema for the whole site configuration.
 *
 * Everything a barbershop needs to customise the template lives in a single
 * config object (see `src/config/site.ts`). This schema is the single source of
 * truth for its shape and is validated at import time, so a malformed config
 * fails fast and loudly instead of rendering a broken page.
 */

const hexColor = z
  .string()
  .regex(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, 'Debe ser un color hexadecimal, p.ej. #C9A227')

/** 24h time, "HH:mm". */
const time24 = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Debe ser una hora en formato HH:mm (24h)')

/** Calendar date, "YYYY-MM-DD". */
const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Debe ser una fecha en formato YYYY-MM-DD')

/** International phone number: optional "+" followed by 7-15 digits. */
const intlPhone = z
  .string()
  .regex(/^\+?\d{7,15}$/, 'Debe ser un número en formato internacional, p.ej. +573001234567')

const openInterval = z
  .object({
    open: time24,
    close: time24,
  })
  .refine((i) => i.open < i.close, {
    message: 'La hora de apertura debe ser anterior a la de cierre',
  })

/** A day's opening intervals. An empty array means the shop is closed that day. */
const dayHours = z.array(openInterval)

export const brandSchema = z.object({
  name: z.string().min(1),
  /** Short word/mark shown in the navbar when there is no logo image. */
  logoText: z.string().min(1),
  tagline: z.string().min(1),
  /** Optional path (in /public) to a logo image used instead of logoText. */
  logo: z.string().min(1).optional(),
  colors: z.object({
    /** Main call-to-action / highlight colour. */
    primary: hexColor,
    /** Secondary accent (e.g. the barber-pole red). */
    accent: hexColor,
    /** Page background. */
    background: hexColor,
    /** Default text colour on the background. */
    text: hexColor,
    /** Optional design tokens; derived from background/text when omitted. */
    surface: hexColor.optional(),
    surfaceAlt: hexColor.optional(),
    muted: hexColor.optional(),
    border: hexColor.optional(),
  }),
  /**
   * Font family roles. Each value must be a key registered in
   * `src/app/fonts.ts`; add a font there to make a new one available.
   */
  fonts: z.object({
    display: z.string().min(1),
    body: z.string().min(1),
    script: z.string().min(1).optional(),
    mono: z.string().min(1).optional(),
  }),
})

export const contactSchema = z.object({
  whatsapp: intlPhone,
  phone: z.string().min(1),
  email: z.string().email(),
  instagram: z.string().url().optional(),
  tiktok: z.string().url().optional(),
  facebook: z.string().url().optional(),
})

export const locationSchema = z.object({
  address: z.string().min(1),
  city: z.string().min(1),
  coordinates: z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
  }),
  /** Link opened by the "Cómo llegar" button. */
  googleMapsUrl: z.string().url(),
  /** `src` for the embedded map iframe (lazy-loaded). */
  mapEmbedUrl: z.string().url(),
})

export const hoursSchema = z.object({
  /** IANA timezone used for every open/closed calculation. */
  timezone: z.string().min(1),
  /** Granularity of bookable slots, in minutes. */
  slotMinutes: z.number().int().positive(),
  week: z.object({
    mon: dayHours,
    tue: dayHours,
    wed: dayHours,
    thu: dayHours,
    fri: dayHours,
    sat: dayHours,
    sun: dayHours,
  }),
  /** Dates (YYYY-MM-DD) on which the shop is closed regardless of weekday. */
  holidays: z.array(isoDate).optional(),
})

export const serviceSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  shortDescription: z.string().min(1),
  /** Price in Colombian pesos (integer, no decimals). */
  priceCop: z.number().int().nonnegative(),
  durationMinutes: z.number().int().positive(),
  featured: z.boolean().default(false),
  /** Optional bullet points shown on the service card. */
  includes: z.array(z.string()).optional(),
  /** Optional illustrative image (path in /public). */
  image: z.string().optional(),
})

export const promoSchema = z
  .object({
    /** Id of the service on promotion (must exist in `services`). */
    serviceId: z.string().min(1),
    label: z.string().min(1),
    /** Promotional price in COP. */
    priceCop: z.number().int().nonnegative(),
    /** The promo hides itself automatically after this date (YYYY-MM-DD, inclusive). */
    expiresAt: isoDate,
  })
  .nullable()

/**
 * Per-barber visual "signature" shown in the profile modal. Stored in data so
 * new barbers get their own look without touching the component. `border` and
 * `icon` pick from the styles the component already draws; add a new one there
 * only to introduce a style none of them cover.
 */
export const barberSignatureSchema = z.object({
  /** Accent colour (hex). Overrides the brand primary inside this barber's modal. */
  accent: hexColor,
  /** Photo border treatment. */
  border: z.enum(['fade', 'pole', 'diagonal']),
  /** Signature icon shown by the specialty. */
  icon: z.enum(['razor', 'scissors', 'machine']),
  /** Nickname stamp, e.g. "El Preciso". */
  seal: z.string().min(1),
})

export const barberSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  specialty: z.string().min(1),
  /** Optional photo (path in /public); initials are shown when absent. */
  photo: z.string().optional(),
  instagram: z.string().url().optional(),
  /** Ids of the services this barber performs. Empty = all services. */
  serviceIds: z.array(z.string()).default([]),
  // —— Optional profile shown in the "Conocer más" modal ——
  age: z.number().int().positive().optional(),
  /** Where they are from / based. */
  city: z.string().optional(),
  /** Short "who they are" bio. */
  bio: z.string().optional(),
  /** Years of experience. */
  experienceYears: z.number().int().nonnegative().optional(),
  /** Career story / trajectory. */
  trajectory: z.string().optional(),
  /** Titles, courses, awards. */
  certifications: z.array(z.string()).optional(),
  /** Per-barber visual signature for the modal (accent, border, icon, seal). */
  signature: barberSignatureSchema.optional(),
  /** Showcase cut for the "Cortes" section. Name/price/duration come from `serviceId`. */
  featuredCut: z
    .object({
      serviceId: z.string().min(1),
      before: z.object({ src: z.string().min(1), alt: z.string().min(1) }),
      after: z.object({ src: z.string().min(1), alt: z.string().min(1) }),
    })
    .optional(),
})

export const testimonialSchema = z.object({
  name: z.string().min(1),
  stars: z.number().min(1).max(5),
  text: z.string().min(1),
  date: isoDate,
  service: z.string().optional(),
})

export const featureSchema = z.object({
  /** Name of a lucide-react icon registered in `src/components/Icon.tsx`. */
  icon: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
})

export const stepSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
})

export const faqSchema = z.object({
  question: z.string().min(1),
  answer: z.string().min(1),
})

export const seoSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  /** Absolute canonical URL of the site, e.g. https://barberia.vercel.app */
  siteUrl: z.string().url(),
  ogImageAlt: z.string().min(1).optional(),
})

export const heroSchema = z.object({
  headline: z.string().min(1),
  subheadline: z.string().min(1),
  /** Background image (path in /public), rendered with priority. */
  image: z.string().min(1),
})

/** A photo of the shop space (the "El local" section). */
export const venueImageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
})

export const siteConfigSchema = z
  .object({
    brand: brandSchema,
    contact: contactSchema,
    location: locationSchema,
    hours: hoursSchema,
    hero: heroSchema,
    services: z.array(serviceSchema).min(1),
    promo: promoSchema,
    barbers: z.array(barberSchema).min(1),
    /** Photos of the shop space; the "El local" section hides when empty. */
    venue: z.array(venueImageSchema).default([]),
    testimonials: z.array(testimonialSchema),
    stats: z.object({
      averageRating: z.number().min(0).max(5),
      clientsCount: z.number().int().nonnegative(),
    }),
    features: z.array(featureSchema),
    steps: z.array(stepSchema),
    faq: z.array(faqSchema),
    seo: seoSchema,
  })
  .superRefine((cfg, ctx) => {
    const serviceIds = new Set(cfg.services.map((s) => s.id))

    if (cfg.promo && !serviceIds.has(cfg.promo.serviceId)) {
      ctx.addIssue({
        code: 'custom',
        path: ['promo', 'serviceId'],
        message: `El servicio en promoción "${cfg.promo.serviceId}" no existe en services`,
      })
    }

    cfg.barbers.forEach((barber, barberIndex) => {
      barber.serviceIds.forEach((id, idIndex) => {
        if (!serviceIds.has(id)) {
          ctx.addIssue({
            code: 'custom',
            path: ['barbers', barberIndex, 'serviceIds', idIndex],
            message: `El barbero "${barber.name}" referencia un servicio inexistente: "${id}"`,
          })
        }
      })

      if (barber.featuredCut && !serviceIds.has(barber.featuredCut.serviceId)) {
        ctx.addIssue({
          code: 'custom',
          path: ['barbers', barberIndex, 'featuredCut', 'serviceId'],
          message: `El corte destacado de "${barber.name}" referencia un servicio inexistente: "${barber.featuredCut.serviceId}"`,
        })
      }
    })
  })

export type Brand = z.infer<typeof brandSchema>
export type Contact = z.infer<typeof contactSchema>
export type SiteLocation = z.infer<typeof locationSchema>
export type Hours = z.infer<typeof hoursSchema>
export type WeekdayKey = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'
export type Service = z.infer<typeof serviceSchema>
export type Promo = z.infer<typeof promoSchema>
export type Barber = z.infer<typeof barberSchema>
export type Testimonial = z.infer<typeof testimonialSchema>
export type Feature = z.infer<typeof featureSchema>
export type Step = z.infer<typeof stepSchema>
export type Faq = z.infer<typeof faqSchema>
export type Seo = z.infer<typeof seoSchema>
export type Hero = z.infer<typeof heroSchema>
export type VenueImage = z.infer<typeof venueImageSchema>
export type SiteConfig = z.infer<typeof siteConfigSchema>

/** Parse and validate a raw config object, throwing a readable error on failure. */
export function defineSiteConfig(raw: unknown): SiteConfig {
  const result = siteConfigSchema.safeParse(raw)
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  • ${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('\n')
    throw new Error(`La configuración del sitio no es válida:\n${issues}`)
  }
  return result.data
}
