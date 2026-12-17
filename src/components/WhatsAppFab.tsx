'use client'

import { usePathname } from 'next/navigation'
import { track } from '@vercel/analytics'
import { WhatsAppIcon } from './BrandIcons'

/**
 * Floating WhatsApp button. Hidden on the booking route (where WhatsApp is the
 * final step). Reports a `click_whatsapp` analytics event.
 */
export default function WhatsAppFab({ href, label }: { href: string; label: string }) {
  const pathname = usePathname()
  if (pathname?.startsWith('/reservar')) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={() => track('click_whatsapp', { section: 'fab' })}
      className="group fixed bottom-6 right-5 z-50 flex items-center gap-3 md:right-6"
    >
      <span className="hidden whitespace-nowrap rounded-md border border-border bg-surface px-3 py-2 font-mono text-sm text-foreground opacity-0 -translate-x-2 transition-all group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        {label}
      </span>
      <span className="relative block h-14 w-14 shrink-0">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-75 motion-reduce:animate-none" />
        <span className="absolute inset-0 flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform group-hover:scale-110 group-active:scale-95">
          <WhatsAppIcon size={28} />
        </span>
      </span>
    </a>
  )
}
