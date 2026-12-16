import { describe, it, expect } from 'vitest'
import { siteConfig } from './site'
import { barberiaNorteConfig } from './examples/barberia-norte'

// Importing a config runs `defineSiteConfig`, which throws on invalid data,
// so these tests fail loudly if a config drifts out of the schema.

describe('site configuration', () => {
  it('has at least one service and barber', () => {
    expect(siteConfig.services.length).toBeGreaterThan(0)
    expect(siteConfig.barbers.length).toBeGreaterThan(0)
  })

  it('promo (if present) references a real service', () => {
    if (siteConfig.promo) {
      const ids = siteConfig.services.map((s) => s.id)
      expect(ids).toContain(siteConfig.promo.serviceId)
    }
  })

  it('every barber references real services', () => {
    const ids = new Set(siteConfig.services.map((s) => s.id))
    for (const barber of siteConfig.barbers) {
      for (const id of barber.serviceIds) {
        expect(ids.has(id)).toBe(true)
      }
    }
  })
})

describe('example configuration', () => {
  it('parses and is distinct from the default', () => {
    expect(barberiaNorteConfig.brand.name).toBe('Barbería Norte')
    expect(barberiaNorteConfig.brand.colors.primary).not.toBe(siteConfig.brand.colors.primary)
  })
})
