import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import { fontVariablesClassName } from './fonts'
import { siteConfig } from '@/config/site'
import { buildBrandStyle } from '@/lib/theme'
import { buildHairSalonJsonLd } from '@/lib/structured-data'
import { buildWhatsappUrl } from '@/lib/whatsapp'
import { formatCop } from '@/lib/format'
import Navbar from '@/components/sections/Navbar'
import SiteFooter from '@/components/sections/SiteFooter'
import WhatsAppFab from '@/components/WhatsAppFab'
import MobileBookingBar from '@/components/MobileBookingBar'

const { brand, seo, contact, services } = siteConfig

export const metadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: {
    default: seo.title,
    template: `%s | ${brand.name}`,
  },
  description: seo.description,
  applicationName: brand.name,
  authors: [{ name: brand.name }],
  creator: brand.name,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: seo.siteUrl,
    siteName: brand.name,
    title: seo.title,
    description: seo.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: seo.title,
    description: seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: brand.colors.background,
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const brandStyle = buildBrandStyle(siteConfig)
  const jsonLd = buildHairSalonJsonLd(siteConfig)
  const whatsappUrl = buildWhatsappUrl(
    contact.whatsapp,
    `Hola, quiero agendar una cita en ${brand.name}.`,
  )
  const priceFrom = formatCop(Math.min(...services.map((s) => s.priceCop)))

  return (
    <html
      lang="es"
      className={fontVariablesClassName}
      style={brandStyle}
      data-scroll-behavior="smooth"
    >
      <body className="texture-canvas min-h-screen overflow-x-hidden pb-20 md:pb-0">
        <Navbar brandName={brand.name} logoText={brand.logoText} logo={brand.logo} />
        {children}
        <SiteFooter />
        <MobileBookingBar priceFrom={priceFrom} />
        <WhatsAppFab href={whatsappUrl} label="Escríbenos por WhatsApp" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
