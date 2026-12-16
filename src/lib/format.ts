/** Formatting helpers for Colombian Spanish (es-CO). */

/** Format a COP amount without decimals, e.g. 25000 → "$ 25.000". */
export function formatCop(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Format a rating like 4.9 (always one decimal). */
export function formatRating(rating: number): string {
  return rating.toFixed(1)
}

/** Format a client count, e.g. 1200 → "1.200". */
export function formatCount(count: number): string {
  return new Intl.NumberFormat('es-CO').format(count)
}

/**
 * Format a plain calendar date (YYYY-MM-DD) in long Spanish form,
 * e.g. "sábado, 28 de septiembre de 2026". Uses UTC so the date is not shifted.
 */
export function formatDateLong(dateISO: string): string {
  return new Date(`${dateISO}T00:00:00Z`).toLocaleDateString('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
}

/** Short form of a plain calendar date, e.g. "sáb 28 sep". */
export function formatDateShort(dateISO: string): string {
  return new Date(`${dateISO}T00:00:00Z`).toLocaleDateString('es-CO', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  })
}

/** Month + day only, e.g. "28 de septiembre". */
export function formatDayMonth(dateISO: string): string {
  return new Date(`${dateISO}T00:00:00Z`).toLocaleDateString('es-CO', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
}

/** Uppercase the first letter (e.g. weekday names come lowercased in es). */
export function capitalize(text: string): string {
  return text.length ? text.charAt(0).toUpperCase() + text.slice(1) : text
}
