import { ImageResponse } from 'next/og'
import { siteConfig } from '@/config/site'

export const size = { width: 512, height: 512 }
export const contentType = 'image/png'

export default function Icon() {
  const { brand } = siteConfig
  const letter = brand.logoText.trim().charAt(0).toUpperCase() || 'B'

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: brand.colors.background,
        color: brand.colors.primary,
        fontSize: 340,
        fontWeight: 700,
      }}
    >
      {letter}
    </div>,
    { ...size },
  )
}
