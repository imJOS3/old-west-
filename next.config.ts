import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    // Prefer modern formats for smaller payloads.
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    // Keep old URLs working after the landing-page refactor.
    return [
      { source: '/reservas', destination: '/reservar', permanent: true },
      { source: '/reservas/nueva', destination: '/reservar', permanent: true },
      { source: '/resenas', destination: '/#resenas', permanent: true },
      { source: '/cortes-top', destination: '/#galeria', permanent: true },
    ]
  },
}

export default nextConfig
