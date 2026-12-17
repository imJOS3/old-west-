'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import BookingButton from '@/components/BookingButton'
import { NAV_LINKS, SECTION_IDS } from './sections'

type NavbarProps = {
  brandName: string
  logoText: string
  logo?: string
}

/**
 * Sticky top navigation: anchor links + "Reservar" CTA. Compacts on scroll and
 * collapses into an accessible hamburger menu on mobile.
 */
export default function Navbar({ brandName, logoText, logo }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header
      className={`sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md transition-shadow ${
        scrolled ? 'shadow-lg shadow-black/30' : ''
      }`}
    >
      <div
        className={`absolute bottom-0 left-0 h-1 w-full barber-stripe barber-stripe-animated pointer-events-none transition-opacity duration-300 ${
          scrolled ? 'opacity-0' : 'opacity-100'
        }`}
        aria-hidden="true"
      />

      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-[padding] duration-300 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <Link
          href={`/#${SECTION_IDS.hero}`}
          className="flex items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          {logo ? (
            <Image
              src={logo}
              alt={brandName}
              width={140}
              height={40}
              className="h-9 w-auto"
              priority
            />
          ) : (
            <span className="font-display text-2xl tracking-wide text-foreground">{logoText}</span>
          )}
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-5 lg:gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-mono text-sm uppercase tracking-wide text-muted transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <BookingButton section="navbar" className="px-5 py-2.5">
            Reservar
          </BookingButton>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-border bg-surface text-foreground transition hover:border-primary md:hidden"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full border-b border-border bg-background/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          menuOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label="Principal (móvil)" className="flex flex-col gap-2 px-4 pb-4 pt-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-md border border-border bg-surface px-4 py-3 text-muted transition hover:border-primary hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <BookingButton section="navbar-mobile" className="mt-1 px-4 py-3">
            Reservar cita
          </BookingButton>
        </nav>
      </div>
    </header>
  )
}
