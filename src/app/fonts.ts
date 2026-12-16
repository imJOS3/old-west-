import {
  Rye,
  Inter,
  Alex_Brush,
  IBM_Plex_Mono,
  Oswald,
  Poppins,
  Dancing_Script,
} from 'next/font/google'

/**
 * Font registry for the template.
 *
 * `next/font` self-hosts Google Fonts at build time (no runtime request to
 * Google, no layout shift). Each font exposes a CSS variable; the active config
 * (`brand.fonts`) picks which variable fills each role (display / body / …) via
 * `src/lib/theme.ts`.
 *
 * To offer a new font to configs, add a `next/font` loader below and register
 * it in `fontVariables`. Keep `preload: true` only for fonts your *active*
 * config actually uses, to avoid shipping preload hints for unused fonts.
 */

// —— Fonts used by the default config (preloaded) ——
const rye = Rye({ weight: '400', subsets: ['latin'], variable: '--font-rye', display: 'swap' })
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const alexBrush = Alex_Brush({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-alex-brush',
  display: 'swap',
})
const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

// —— Extra fonts available to alternative configs (not preloaded) ——
const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
  preload: false,
})
const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
  preload: false,
})
const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-dancing-script',
  display: 'swap',
  preload: false,
})

/** Map of config font name → { className, cssVar } so themes can resolve fonts. */
export const fontRegistry: Record<string, { className: string; cssVar: string }> = {
  Rye: { className: rye.variable, cssVar: '--font-rye' },
  Inter: { className: inter.variable, cssVar: '--font-inter' },
  'Alex Brush': { className: alexBrush.variable, cssVar: '--font-alex-brush' },
  'IBM Plex Mono': { className: ibmPlexMono.variable, cssVar: '--font-ibm-plex-mono' },
  Oswald: { className: oswald.variable, cssVar: '--font-oswald' },
  Poppins: { className: poppins.variable, cssVar: '--font-poppins' },
  'Dancing Script': { className: dancingScript.variable, cssVar: '--font-dancing-script' },
}

/** Every font's variable className, to attach to <html> so all CSS vars exist. */
export const fontVariablesClassName = Object.values(fontRegistry)
  .map((f) => f.className)
  .join(' ')

/** Resolve a config font name to its CSS variable reference, with a safe fallback. */
export function fontVar(name: string): string {
  const entry = fontRegistry[name]
  return entry ? `var(${entry.cssVar})` : 'ui-sans-serif, system-ui, sans-serif'
}
