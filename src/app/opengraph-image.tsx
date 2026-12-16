import { ImageResponse } from 'next/og'
import { siteConfig } from '@/config/site'
import { formatRating, formatCount } from '@/lib/format'

export const alt = siteConfig.seo.ogImageAlt ?? siteConfig.seo.title
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  const { brand, stats, location, seo } = siteConfig
  const muted = brand.colors.muted ?? brand.colors.text

  return new ImageResponse(
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 90,
        background: brand.colors.background,
        color: brand.colors.text,
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: 14,
          background: brand.colors.primary,
        }}
      />
      <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, color: brand.colors.primary }}>
        {brand.tagline.toUpperCase()}
      </div>
      <div
        style={{ display: 'flex', fontSize: 92, fontWeight: 700, marginTop: 16, lineHeight: 1.05 }}
      >
        {brand.name}
      </div>
      <div style={{ display: 'flex', fontSize: 34, color: muted, marginTop: 28 }}>
        {formatRating(stats.averageRating)} / 5 · +{formatCount(stats.clientsCount)} clientes ·{' '}
        {location.city}
      </div>
      <div style={{ display: 'flex', fontSize: 24, color: muted, marginTop: 40 }}>
        {seo.siteUrl.replace(/^https?:\/\//, '')}
      </div>
    </div>,
    { ...size },
  )
}
