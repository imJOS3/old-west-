'use client'

import { usePathname } from 'next/navigation'
import BookingButton from './BookingButton'

/**
 * Sticky bottom "Reservar" bar shown only on mobile. Hidden on the booking
 * route itself (where the form is the main action). The body has bottom padding
 * so the bar never covers content.
 */
export default function MobileBookingBar({ priceFrom }: { priceFrom?: string }) {
  const pathname = usePathname()
  if (pathname?.startsWith('/reservar')) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-md md:hidden">
      <div className="flex items-center gap-3">
        {priceFrom ? (
          <div className="shrink-0 leading-tight">
            <span className="block font-mono text-[10px] uppercase tracking-wide text-muted">
              Desde
            </span>
            <span className="font-mono text-sm text-primary">{priceFrom}</span>
          </div>
        ) : null}
        <BookingButton section="mobile-bar" className="flex-1 py-3">
          Reservar cita
        </BookingButton>
      </div>
    </div>
  )
}
