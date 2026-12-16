import type { SiteConfig, WeekdayKey } from '@/config/schema'

/**
 * Build a schema.org `HairSalon` (a `LocalBusiness`) JSON-LD object from the
 * site config, for rich results in Google. Injected in `app/layout.tsx`.
 */

const DAY_OF_WEEK: Record<WeekdayKey, string> = {
  mon: 'Monday',
  tue: 'Tuesday',
  wed: 'Wednesday',
  thu: 'Thursday',
  fri: 'Friday',
  sat: 'Saturday',
  sun: 'Sunday',
}

export function buildHairSalonJsonLd(config: SiteConfig) {
  const { brand, location, hours, contact, services, stats, seo } = config

  const openingHoursSpecification = (
    Object.entries(hours.week) as [WeekdayKey, { open: string; close: string }[]][]
  ).flatMap(([day, intervals]) =>
    intervals.map((interval) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: DAY_OF_WEEK[day],
      opens: interval.open,
      closes: interval.close,
    })),
  )

  const sameAs = [contact.instagram, contact.tiktok, contact.facebook].filter(Boolean)

  return {
    '@context': 'https://schema.org',
    '@type': 'HairSalon',
    '@id': `${seo.siteUrl}/#business`,
    name: brand.name,
    description: seo.description,
    url: seo.siteUrl,
    image: `${seo.siteUrl}/opengraph-image`,
    telephone: contact.phone,
    email: contact.email,
    priceRange: '$$',
    currenciesAccepted: 'COP',
    address: {
      '@type': 'PostalAddress',
      streetAddress: location.address,
      addressLocality: location.city,
      addressCountry: 'CO',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: location.coordinates.lat,
      longitude: location.coordinates.lng,
    },
    hasMap: location.googleMapsUrl,
    openingHoursSpecification,
    ...(sameAs.length ? { sameAs } : {}),
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: stats.averageRating,
      reviewCount: stats.clientsCount,
      bestRating: 5,
      worstRating: 1,
    },
    makesOffer: services.map((service) => ({
      '@type': 'Offer',
      priceCurrency: 'COP',
      price: service.priceCop,
      itemOffered: {
        '@type': 'Service',
        name: service.name,
        description: service.shortDescription,
      },
    })),
  }
}
