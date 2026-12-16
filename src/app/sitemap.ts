import type { MetadataRoute } from 'next'
import { siteConfig } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.seo.siteUrl
  const lastModified = new Date()
  return [
    { url: base, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/reservar`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
  ]
}
