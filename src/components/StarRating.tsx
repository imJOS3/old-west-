import { formatRating } from '@/lib/format'

type StarRatingProps = {
  /** Rating from 0 to 5. */
  value: number
  /** Tailwind font-size class controlling star size. */
  className?: string
}

/** Accessible 5-star rating display (single `img` role with a label). */
export default function StarRating({ value, className = 'text-base' }: StarRatingProps) {
  const rounded = Math.round(value)
  return (
    <span
      className={`inline-flex leading-none ${className}`}
      role="img"
      aria-label={`${formatRating(value)} de 5 estrellas`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          aria-hidden="true"
          className={n <= rounded ? 'text-primary' : 'text-muted/40'}
        >
          ★
        </span>
      ))}
    </span>
  )
}
