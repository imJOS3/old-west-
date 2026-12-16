/**
 * Minimal iCalendar (.ics) generation for the "Agregar a mi calendario" button.
 * Pure and framework-free so it can be unit-tested.
 */

export type IcsEvent = {
  title: string
  description?: string
  location?: string
  url?: string
  /** Event start as an absolute instant (UTC). */
  start: Date
  durationMinutes: number
  /** Stable unique id; one is derived from the start time when omitted. */
  uid?: string
  /** Creation timestamp; defaults to now. Exposed for deterministic tests. */
  dtstamp?: Date
}

/** Format a Date as an iCal UTC timestamp: YYYYMMDDTHHMMSSZ. */
function formatUtc(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z')
}

/** Escape text per RFC 5545 (commas, semicolons, backslashes, newlines). */
function escapeText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n')
}

/**
 * Compute a timezone's UTC offset (in minutes) at a given instant, e.g.
 * America/Bogota → -300. Positive means ahead of UTC.
 */
export function getTimeZoneOffsetMinutes(timeZone: string, date: Date): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'longOffset',
  }).formatToParts(date)
  const name = parts.find((p) => p.type === 'timeZoneName')?.value ?? ''
  const match = name.match(/GMT([+-])(\d{1,2})(?::?(\d{2}))?/)
  if (!match) return 0
  const sign = match[1] === '-' ? -1 : 1
  const hours = Number(match[2])
  const minutes = Number(match[3] ?? '0')
  return sign * (hours * 60 + minutes)
}

/**
 * Convert a wall-clock date + time in a given timezone to the absolute UTC
 * instant. Accurate for fixed-offset zones (e.g. America/Bogota, no DST).
 */
export function zonedTimeToUtc(dateISO: string, time: string, timeZone: string): Date {
  const [year, month, day] = dateISO.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  const asUtc = Date.UTC(year, month - 1, day, hour, minute)
  const offsetMinutes = getTimeZoneOffsetMinutes(timeZone, new Date(asUtc))
  return new Date(asUtc - offsetMinutes * 60000)
}

/** Build a complete VCALENDAR string with a single VEVENT. */
export function buildIcs(event: IcsEvent): string {
  const start = formatUtc(event.start)
  const end = formatUtc(new Date(event.start.getTime() + event.durationMinutes * 60000))
  const dtstamp = formatUtc(event.dtstamp ?? new Date())
  const uid = event.uid ?? `${event.start.getTime()}@barberia`

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Barberia//Reservas//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtstamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeText(event.title)}`,
  ]

  if (event.description) lines.push(`DESCRIPTION:${escapeText(event.description)}`)
  if (event.location) lines.push(`LOCATION:${escapeText(event.location)}`)
  if (event.url) lines.push(`URL:${escapeText(event.url)}`)

  lines.push('END:VEVENT', 'END:VCALENDAR')
  return lines.join('\r\n')
}

/** Build a `data:` URL for an .ics file, usable as an anchor `href`. */
export function buildIcsDataUrl(event: IcsEvent): string {
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(buildIcs(event))}`
}
