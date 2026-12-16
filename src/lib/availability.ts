import type { Hours, WeekdayKey } from '@/config/schema'

/**
 * Pure booking-availability logic.
 *
 * Everything here is deterministic given an explicit `now: Date`, so it can be
 * unit-tested without mocking the clock. All day/time reasoning happens in the
 * shop's configured timezone (e.g. America/Bogota) via `Intl`, never the
 * server's local time.
 */

export type TimeInterval = { open: string; close: string }

/** JS `getUTCDay()` order: 0 = Sunday … 6 = Saturday. */
const WEEKDAY_KEYS: WeekdayKey[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

/** Convert "HH:mm" to minutes since midnight. */
export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number)
  return h * 60 + m
}

/** Convert minutes since midnight to "HH:mm". */
export function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

/**
 * Weekday key for a calendar date. A date's weekday is independent of timezone,
 * so this reads the date as UTC midnight.
 */
export function weekdayKeyForDate(dateISO: string): WeekdayKey {
  const idx = new Date(`${dateISO}T00:00:00Z`).getUTCDay()
  return WEEKDAY_KEYS[idx]
}

/** The current calendar date (YYYY-MM-DD) and minutes-since-midnight in a timezone. */
export function zonedNow(now: Date, timeZone: string): { dateISO: string; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now)

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00'
  const dateISO = `${get('year')}-${get('month')}-${get('day')}`
  let hour = Number(get('hour'))
  if (hour === 24) hour = 0 // some runtimes emit "24" at midnight
  const minutes = hour * 60 + Number(get('minute'))
  return { dateISO, minutes }
}

/** Opening intervals for a given date ([] = closed, including holidays). */
export function intervalsForDate(hours: Hours, dateISO: string): TimeInterval[] {
  if (hours.holidays?.includes(dateISO)) return []
  return hours.week[weekdayKeyForDate(dateISO)] ?? []
}

/** Is the shop closed all day on this date? */
export function isClosedOn(hours: Hours, dateISO: string): boolean {
  return intervalsForDate(hours, dateISO).length === 0
}

export type AvailabilityParams = {
  hours: Hours
  /** The service being booked — its duration must fit before closing. */
  durationMinutes: number
  /** The selected calendar date (YYYY-MM-DD). */
  dateISO: string
  /** The reference "now" (any Date). */
  now: Date
  /** Minimum minutes of lead time from now before a slot can be booked. */
  leadMinutes?: number
}

/**
 * Bookable start times ("HH:mm") for a date: stepped by `slotMinutes`, never in
 * the past (when the date is today in the shop timezone), never on closed days,
 * and only where the full service duration fits before closing.
 */
export function availableSlots(params: AvailabilityParams): string[] {
  const { hours, durationMinutes, dateISO, now, leadMinutes = 0 } = params

  const intervals = intervalsForDate(hours, dateISO)
  if (intervals.length === 0) return []

  const znow = zonedNow(now, hours.timezone)
  if (dateISO < znow.dateISO) return [] // date already in the past
  const isToday = dateISO === znow.dateISO
  const earliest = znow.minutes + leadMinutes

  const slots = new Set<number>()
  for (const interval of intervals) {
    const start = timeToMinutes(interval.open)
    const end = timeToMinutes(interval.close)
    for (let t = start; t + durationMinutes <= end; t += hours.slotMinutes) {
      if (isToday && t < earliest) continue
      slots.add(t)
    }
  }

  return [...slots].sort((a, b) => a - b).map(minutesToTime)
}

/**
 * The next `count` calendar dates (starting today, in the shop timezone) on
 * which the shop is open at all. Useful to build a date picker.
 */
export function upcomingOpenDates(hours: Hours, now: Date, count: number): string[] {
  const znow = zonedNow(now, hours.timezone)
  const dates: string[] = []
  const cursor = new Date(`${znow.dateISO}T00:00:00Z`)

  for (let i = 0; dates.length < count && i < 365; i++) {
    const dateISO = cursor.toISOString().slice(0, 10)
    if (!isClosedOn(hours, dateISO)) dates.push(dateISO)
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }
  return dates
}

export type OpenState = {
  open: boolean
  /** When open: the "HH:mm" the current interval closes. */
  closesAt?: string
  /** When closed: the next time the shop opens. */
  nextOpen?: { dateISO: string; time: string; dayOffset: number }
}

/**
 * Whether the shop is open right now and, if not, when it opens next (searching
 * up to a week ahead). `dayOffset` is 0 for today, 1 for tomorrow, etc.
 */
export function getOpenState(hours: Hours, now: Date): OpenState {
  const znow = zonedNow(now, hours.timezone)

  // Open right now?
  for (const interval of intervalsForDate(hours, znow.dateISO)) {
    const open = timeToMinutes(interval.open)
    const close = timeToMinutes(interval.close)
    if (znow.minutes >= open && znow.minutes < close) {
      return { open: true, closesAt: interval.close }
    }
  }

  // Find the next opening, starting today.
  const cursor = new Date(`${znow.dateISO}T00:00:00Z`)
  for (let dayOffset = 0; dayOffset <= 7; dayOffset++) {
    const dateISO = cursor.toISOString().slice(0, 10)
    const intervals = intervalsForDate(hours, dateISO)
    for (const interval of intervals) {
      const open = timeToMinutes(interval.open)
      if (dayOffset > 0 || open > znow.minutes) {
        return { open: false, nextOpen: { dateISO, time: interval.open, dayOffset } }
      }
    }
    cursor.setUTCDate(cursor.getUTCDate() + 1)
  }

  return { open: false }
}
