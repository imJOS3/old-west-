import { describe, it, expect } from 'vitest'
import { buildIcs, buildIcsDataUrl, zonedTimeToUtc, getTimeZoneOffsetMinutes } from './ics'

describe('getTimeZoneOffsetMinutes', () => {
  it('returns -300 for America/Bogota (UTC-5, no DST)', () => {
    expect(getTimeZoneOffsetMinutes('America/Bogota', new Date('2026-09-28T12:00:00Z'))).toBe(-300)
  })
  it('returns 0 for UTC', () => {
    expect(getTimeZoneOffsetMinutes('UTC', new Date('2026-09-28T12:00:00Z'))).toBe(0)
  })
})

describe('zonedTimeToUtc', () => {
  it('converts a Bogota wall-clock time to the correct UTC instant', () => {
    // 15:00 in Bogota (UTC-5) is 20:00 UTC
    const utc = zonedTimeToUtc('2026-09-28', '15:00', 'America/Bogota')
    expect(utc.toISOString()).toBe('2026-09-28T20:00:00.000Z')
  })
})

describe('buildIcs', () => {
  const ics = buildIcs({
    title: 'Reserva — Fade + Barba, El Corte',
    description: 'Con Carlos Rueda',
    location: 'Calle 123 #45-67, Bogotá',
    start: new Date('2026-09-28T20:00:00Z'),
    durationMinutes: 35,
    uid: 'test@barberia',
    dtstamp: new Date('2026-01-01T00:00:00Z'),
  })

  it('wraps a single VEVENT in a VCALENDAR', () => {
    expect(ics.startsWith('BEGIN:VCALENDAR')).toBe(true)
    expect(ics.trimEnd().endsWith('END:VCALENDAR')).toBe(true)
    expect(ics).toContain('BEGIN:VEVENT')
    expect(ics).toContain('END:VEVENT')
  })

  it('formats start/end/stamp as UTC timestamps', () => {
    expect(ics).toContain('DTSTART:20260928T200000Z')
    expect(ics).toContain('DTEND:20260928T203500Z') // +35 minutes
    expect(ics).toContain('DTSTAMP:20260101T000000Z')
    expect(ics).toContain('UID:test@barberia')
  })

  it('escapes commas in text fields per RFC 5545', () => {
    expect(ics).toContain('SUMMARY:Reserva — Fade + Barba\\, El Corte')
    expect(ics).toContain('LOCATION:Calle 123 #45-67\\, Bogotá')
  })

  it('uses CRLF line endings', () => {
    expect(ics).toContain('\r\n')
  })
})

describe('buildIcsDataUrl', () => {
  it('produces a calendar data URL', () => {
    const url = buildIcsDataUrl({
      title: 'Reserva',
      start: new Date('2026-09-28T20:00:00Z'),
      durationMinutes: 30,
    })
    expect(url.startsWith('data:text/calendar;charset=utf-8,')).toBe(true)
  })
})
