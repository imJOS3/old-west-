import type { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site'

export default function manifest(): MetadataRoute.Manifest {
  const { brand, seo } = siteConfig
  return {
    name: brand.name,
    short_name: brand.logoText,
    description: seo.description,
    start_url: '/',
    display: 'standalone',
    lang: 'es-CO',
    background_color: brand.colors.background,
    theme_color: brand.colors.background,
    icons: [
      { src: '/icon', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
    ],
  }
}
