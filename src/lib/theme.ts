import type { CSSProperties } from 'react'
import type { SiteConfig } from '@/config/schema'
import { fontVar } from '@/app/fonts'

/**
 * Translate the active config's brand colours and fonts into CSS custom
 * properties. These are attached to <html> (see `app/layout.tsx`); the Tailwind
 * `@theme` block in `globals.css` maps them to utility classes, so changing the
 * config restyles the whole site at runtime.
 *
 * Optional colour tokens (surface/muted/border) are derived from background and
 * text with `color-mix` when a config does not provide them, so a minimal
 * config (just primary/accent/background/text) still looks coherent.
 */
export function buildBrandStyle(config: SiteConfig): CSSProperties {
  const c = config.brand.colors
  const f = config.brand.fonts

  const surface = c.surface ?? `color-mix(in srgb, ${c.background} 88%, ${c.text})`
  const surfaceAlt = c.surfaceAlt ?? `color-mix(in srgb, ${c.background} 80%, ${c.text})`
  const muted = c.muted ?? `color-mix(in srgb, ${c.text} 58%, ${c.background})`
  const border = c.border ?? `color-mix(in srgb, ${c.background} 72%, ${c.text})`

  return {
    '--brand-primary': c.primary,
    '--brand-accent': c.accent,
    '--brand-background': c.background,
    '--brand-foreground': c.text,
    '--brand-surface': surface,
    '--brand-surface-alt': surfaceAlt,
    '--brand-muted': muted,
    '--brand-border': border,
    '--brand-font-display': fontVar(f.display),
    '--brand-font-body': fontVar(f.body),
    '--brand-font-script': fontVar(f.script ?? f.body),
    '--brand-font-mono': fontVar(f.mono ?? f.body),
  } as CSSProperties
}
