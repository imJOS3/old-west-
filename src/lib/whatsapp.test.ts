import { describe, it, expect } from 'vitest'
import {
  buildBookingMessage,
  normalizePhone,
  buildWhatsappUrl,
  buildBookingWhatsappUrl,
  type BookingDetails,
} from './whatsapp'

const details: BookingDetails = {
  serviceName: 'Fade + Barba',
  barberName: 'Carlos Rueda',
  dateLabel: 'sábado, 28 de septiembre de 2026',
  time: '15:00',
  customerName: 'Juan Pérez',
  phone: '+57 310 555 1234',
}

describe('buildBookingMessage', () => {
  it('builds the pre-filled message with a named barber', () => {
    expect(buildBookingMessage(details)).toBe(
      'Hola, quiero reservar Fade + Barba con Carlos Rueda el sábado, 28 de septiembre de 2026 a las 15:00. Soy Juan Pérez, +57 310 555 1234.',
    )
  })

  it('handles "cualquiera" when no barber is chosen', () => {
    expect(buildBookingMessage({ ...details, barberName: null })).toContain(
      'con cualquier barbero disponible',
    )
  })

  it('adds the promo price line only when a priceLabel is given', () => {
    expect(buildBookingMessage(details)).not.toContain('Precio:')
    expect(
      buildBookingMessage({ ...details, priceLabel: '$ 34.000 (antes $ 40.000)' }),
    ).toContain('Precio: $ 34.000 (antes $ 40.000). Soy Juan Pérez')
  })
})

describe('normalizePhone', () => {
  it('strips everything but digits', () => {
    expect(normalizePhone('+57 300 123 4567')).toBe('573001234567')
    expect(normalizePhone('(310) 555-1234')).toBe('3105551234')
  })
})

describe('buildWhatsappUrl', () => {
  it('builds a wa.me link with an encoded message', () => {
    const url = buildWhatsappUrl('+573001234567', 'Hola, ¿cómo están?')
    expect(url.startsWith('https://wa.me/573001234567?text=')).toBe(true)
    expect(url).toContain(encodeURIComponent('Hola, ¿cómo están?'))
  })
})

describe('buildBookingWhatsappUrl', () => {
  it('combines message + link and round-trips through decoding', () => {
    const url = buildBookingWhatsappUrl('+57 300 123 4567', details)
    expect(url.startsWith('https://wa.me/573001234567?text=')).toBe(true)
    const decoded = decodeURIComponent(url.split('text=')[1])
    expect(decoded).toBe(buildBookingMessage(details))
  })
})
