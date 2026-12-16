/** Shared Tailwind class strings so buttons look identical everywhere. */

const base =
  'inline-flex items-center justify-center gap-2 rounded-md font-mono text-sm font-semibold uppercase tracking-wide transition-[transform,background-color,color,filter] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40'

const variants = {
  primary: 'bg-primary text-background hover:brightness-95 hover:scale-[1.03] active:scale-95',
  secondary:
    'border border-primary text-primary hover:bg-primary hover:text-background hover:scale-[1.03] active:scale-95',
  ghost: 'text-foreground hover:text-primary',
} as const

export type ButtonVariant = keyof typeof variants

/** Compose the classes for a button/link of a given variant. */
export function buttonClasses(variant: ButtonVariant = 'primary', extra = ''): string {
  return `${base} ${variants[variant]} ${extra}`.trim()
}
