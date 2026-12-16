import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { buildWhatsappUrl } from '@/lib/whatsapp'
import { InstagramIcon, TikTokIcon, FacebookIcon, WhatsAppIcon } from '@/components/BrandIcons'
import { NAV_LINKS } from './sections'
import type { WeekdayKey } from '@/config/schema'

const DAY_LABELS: Record<WeekdayKey, string> = {
  mon: 'Lun',
  tue: 'Mar',
  wed: 'Mié',
  thu: 'Jue',
  fri: 'Vie',
  sat: 'Sáb',
  sun: 'Dom',
}
const DAY_ORDER: WeekdayKey[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']

export default function SiteFooter() {
  const { brand, contact, location, hours } = siteConfig
  const year = new Date().getFullYear()

  const socials = [
    contact.instagram && { label: 'Instagram', href: contact.instagram, Icon: InstagramIcon },
    contact.tiktok && { label: 'TikTok', href: contact.tiktok, Icon: TikTokIcon },
    contact.facebook && { label: 'Facebook', href: contact.facebook, Icon: FacebookIcon },
    {
      label: 'WhatsApp',
      href: buildWhatsappUrl(contact.whatsapp, `Hola, quiero agendar una cita en ${brand.name}.`),
      Icon: WhatsAppIcon,
    },
  ].filter(Boolean) as { label: string; href: string; Icon: typeof InstagramIcon }[]

  return (
    <footer className="border-t border-border bg-background px-4 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <p className="font-display text-2xl text-foreground">{brand.logoText}</p>
          <p className="mt-3 max-w-xs text-sm text-muted">{brand.tagline}</p>
          <div className="mt-5 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted transition hover:border-primary hover:text-primary"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Secciones" className="text-sm">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">Explora</h2>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted transition hover:text-foreground">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="text-sm">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">
            Contacto
          </h2>
          <address className="space-y-2 not-italic text-muted">
            <p>
              {location.address}
              <br />
              {location.city}
            </p>
            <p>
              <a
                href={`tel:${contact.phone.replace(/\s/g, '')}`}
                className="transition hover:text-foreground"
              >
                {contact.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className="transition hover:text-foreground">
                {contact.email}
              </a>
            </p>
          </address>
        </div>

        <div className="text-sm">
          <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">Horario</h2>
          <ul className="space-y-1 font-mono text-xs text-muted">
            {DAY_ORDER.map((key) => {
              const intervals = hours.week[key]
              return (
                <li key={key} className="flex justify-between gap-4">
                  <span>{DAY_LABELS[key]}</span>
                  <span>
                    {intervals.length === 0
                      ? 'Cerrado'
                      : intervals.map((i) => `${i.open}–${i.close}`).join(', ')}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-6xl border-t border-border pt-6 text-center font-mono text-xs text-muted">
        © {year} {brand.name}. Todos los derechos reservados.
      </div>
    </footer>
  )
}
