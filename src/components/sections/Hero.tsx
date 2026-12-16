import Image from 'next/image'
import Link from 'next/link'
import { siteConfig } from '@/config/site'
import BookingButton from '@/components/BookingButton'
import StarRating from '@/components/StarRating'
import { buttonClasses } from '@/components/ui'
import { formatRating, formatCount } from '@/lib/format'
import { SECTION_IDS } from './sections'

export default function Hero() {
  const { hero, brand, stats } = siteConfig

  return (
    <section
      id={SECTION_IDS.hero}
      className="relative overflow-hidden border-b border-border px-4 py-20 text-center sm:py-28"
    >
      <div className="absolute inset-0">
        <Image
          src={hero.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="scale-105 object-cover"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        <span className="emblem mb-6 animate-fade-up sm:mb-8">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="6" cy="6" r="2.5" />
            <circle cx="6" cy="18" r="2.5" />
            <line x1="8" y1="8" x2="19" y2="19" />
            <line x1="8" y1="16" x2="19" y2="5" />
          </svg>
        </span>

        <p
          className="mb-2 animate-fade-up font-script text-2xl text-primary sm:text-3xl"
          style={{ animationDelay: '100ms' }}
        >
          Bienvenido a {brand.name}
        </p>

        <h1
          className="mb-6 animate-fade-up font-display text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl"
          style={{ animationDelay: '200ms' }}
        >
          {hero.headline}
        </h1>

        <p className="mb-8 max-w-xl animate-fade-up text-muted" style={{ animationDelay: '300ms' }}>
          {hero.subheadline}
        </p>

        <div
          className="mb-8 flex animate-fade-up items-center gap-3 text-sm"
          style={{ animationDelay: '350ms' }}
        >
          <StarRating value={stats.averageRating} className="text-lg" />
          <span className="font-mono text-muted">
            {formatRating(stats.averageRating)} · +{formatCount(stats.clientsCount)} clientes
          </span>
        </div>

        <div
          className="flex animate-fade-up flex-col items-center gap-4 sm:flex-row"
          style={{ animationDelay: '400ms' }}
        >
          <BookingButton section="hero" className="px-8 py-3">
            Reserva tu cita
          </BookingButton>
          <Link
            href={`#${SECTION_IDS.services}`}
            className={buttonClasses('secondary', 'px-8 py-3')}
          >
            Ver servicios
          </Link>
        </div>
      </div>
    </section>
  )
}
