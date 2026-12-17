/**
 * Pure helpers to build the pre-filled WhatsApp booking message and `wa.me`
 * link. Kept framework-free so they are easy to unit-test.
 */

export type BookingDetails = {
  serviceName: string
  /** Barber's name, or `null` for "cualquiera" (any available barber). */
  barberName: string | null
  /** Human-readable date, e.g. "sábado, 28 de septiembre de 2026". */
  dateLabel: string
  /** Time as "HH:mm". */
  time: string
  customerName: string
  phone: string
  /** Optional price line, e.g. "$ 34.000 (antes $ 40.000)". Added when present. */
  priceLabel?: string
}

/** Build the pre-filled booking message in Colombian Spanish. */
export function buildBookingMessage(details: BookingDetails): string {
  const barber = details.barberName
    ? `con ${details.barberName}`
    : 'con cualquier barbero disponible'
  const price = details.priceLabel ? `Precio: ${details.priceLabel}. ` : ''
  return (
    `Hola, quiero reservar ${details.serviceName} ${barber} ` +
    `el ${details.dateLabel} a las ${details.time}. ` +
    price +
    `Soy ${details.customerName}, ${details.phone}.`
  )
}

/** Strip everything but digits from a phone number (wa.me wants digits only). */
export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, '')
}

/** Build a `https://wa.me/<number>?text=<encoded>` link. */
export function buildWhatsappUrl(whatsappNumber: string, message: string): string {
  return `https://wa.me/${normalizePhone(whatsappNumber)}?text=${encodeURIComponent(message)}`
}

/** Convenience: build the full booking WhatsApp link in one call. */
export function buildBookingWhatsappUrl(whatsappNumber: string, details: BookingDetails): string {
  return buildWhatsappUrl(whatsappNumber, buildBookingMessage(details))
}
