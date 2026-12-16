import type { ReactNode } from 'react'

type SectionHeadingProps = {
  eyebrow?: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'center' | 'left'
  id?: string
}

/** Consistent section header (small eyebrow label + display title + subtitle). */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  id,
}: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'text-center' : 'text-left'}>
      {eyebrow ? (
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
      ) : null}
      <h2 id={id} className="font-display text-3xl sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className={`mt-4 text-muted ${align === 'center' ? 'mx-auto max-w-xl' : 'max-w-xl'}`}>
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
