'use client'

import Link from 'next/link'
import { track } from '@vercel/analytics'
import type { ReactNode } from 'react'
import { buttonClasses, type ButtonVariant } from './ui'

type BookingButtonProps = {
  children: ReactNode
  /** Where the click originated (sent with the `click_reservar` event). */
  section: string
  serviceId?: string
  barberId?: string
  /** Adds `?promo=1` so the booking flow applies the promotional price. */
  promo?: boolean
  variant?: ButtonVariant
  className?: string
}

/**
 * Primary "Reservar" call-to-action. Links to `/reservar` with the chosen
 * service/barber preselected via query string, and reports a `click_reservar`
 * analytics event tagged with its originating section.
 */
export default function BookingButton({
  children,
  section,
  serviceId,
  barberId,
  promo,
  variant = 'primary',
  className = '',
}: BookingButtonProps) {
  const params = new URLSearchParams()
  if (serviceId) params.set('servicio', serviceId)
  if (barberId) params.set('barbero', barberId)
  if (promo) params.set('promo', '1')
  const query = params.toString()
  const href = `/reservar${query ? `?${query}` : ''}`

  return (
    <Link
      href={href}
      onClick={() => track('click_reservar', { section })}
      className={buttonClasses(variant, className)}
    >
      {children}
    </Link>
  )
}
