'use server'

import { z } from 'zod'
import { headers } from 'next/headers'

/**
 * Optional booking notification. WhatsApp is the primary, required channel
 * (handled on the client). This Server Action additionally emails the shop when
 * Resend is configured; if it is not, it silently succeeds without emailing, so
 * the booking never fails because of email.
 */

const bookingSchema = z.object({
  serviceName: z.string().min(1).max(120),
  barberName: z.string().max(120).nullable(),
  dateLabel: z.string().min(1).max(120),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  customerName: z.string().min(2).max(80),
  phone: z.string().min(7).max(30),
  // Honeypot: real users never fill this hidden field.
  website: z.string().max(0).optional().or(z.literal('')),
})

export type BookingInput = z.input<typeof bookingSchema>
export type BookingResult = { ok: boolean; emailed: boolean; error?: string }

// Very small in-memory rate limiter (per server instance). Good enough to deter
// casual abuse of the email endpoint; use a shared store for multi-instance.
const RATE_WINDOW_MS = 60_000
const RATE_MAX = 5
const hitsByIp = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hitsByIp.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS)
  if (recent.length >= RATE_MAX) return true
  recent.push(now)
  hitsByIp.set(ip, recent)
  return false
}

export async function submitBooking(input: unknown): Promise<BookingResult> {
  const parsed = bookingSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, emailed: false, error: 'Revisa los datos de la reserva.' }
  }
  const data = parsed.data

  // Honeypot filled → treat as spam, pretend success, do nothing.
  if (data.website && data.website.length > 0) {
    return { ok: true, emailed: false }
  }

  const headerList = await headers()
  const ip = (headerList.get('x-forwarded-for') ?? 'unknown').split(',')[0].trim()
  if (rateLimited(ip)) {
    return {
      ok: false,
      emailed: false,
      error: 'Demasiadas solicitudes. Intenta de nuevo en un minuto.',
    }
  }

  const apiKey = process.env.RESEND_API_KEY
  const notifyEmail = process.env.BOOKING_NOTIFY_EMAIL
  if (!apiKey || !notifyEmail) {
    // Email is optional — nothing configured, so just succeed.
    return { ok: true, emailed: false }
  }

  try {
    const { Resend } = await import('resend')
    const resend = new Resend(apiKey)
    const barber = data.barberName ?? 'Cualquier barbero disponible'
    await resend.emails.send({
      from: process.env.BOOKING_FROM_EMAIL ?? 'Reservas <onboarding@resend.dev>',
      to: notifyEmail,
      subject: `Nueva reserva: ${data.serviceName} — ${data.dateLabel} ${data.time}`,
      text: [
        'Nueva solicitud de reserva desde la web:',
        '',
        `Servicio: ${data.serviceName}`,
        `Barbero: ${barber}`,
        `Fecha: ${data.dateLabel}`,
        `Hora: ${data.time}`,
        `Cliente: ${data.customerName}`,
        `Teléfono: ${data.phone}`,
      ].join('\n'),
    })
    return { ok: true, emailed: true }
  } catch {
    // Never fail the booking because of an email problem.
    return { ok: true, emailed: false }
  }
}
