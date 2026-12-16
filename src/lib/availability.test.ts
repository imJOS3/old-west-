import { describe, it, expect } from 'vitest'
import type { Hours } from '@/config/schema'
import {
  timeToMinutes,
  minutesToTime,
  weekdayKeyForDate,
  zonedNow,
  intervalsForDate,
  isClosedOn,
  availableSlots,
  upcomingOpenDates,
  getOpenState,
} from './availability'

const hours: Hours = {
  timezone: 'America/Bogota', // fixed UTC-5, no DST
  slotMinutes: 30,
  week: {
    mon: [{ open: '09:00', close: '12:00' }],
    tue: [{ open: '09:00', close: '12:00' }],
    wed: [{ open: '09:00', close: '12:00' }],
    thu: [{ open: '09:00', close: '12:00' }],
    fri: [{ open: '09:00', close: '12:00' }],
    sat: [{ open: '09:00', close: '12:00' }],
    sun: [],
  },
  holidays: ['2024-01-03'], // a Wednesday
}

describe('time helpers', () => {
  it('converts between "HH:mm" and minutes', () => {
    expect(timeToMinutes('09:30')).toBe(570)
    expect(timeToMinutes('00:00')).toBe(0)
    expect(minutesToTime(570)).toBe('09:30')
    expect(minutesToTime(0)).toBe('00:00')
  })
})

describe('weekdayKeyForDate', () => {
  it('maps calendar dates to weekday keys (2024-01-01 is a Monday)', () => {
    expect(weekdayKeyForDate('2024-01-01')).toBe('mon')
    expect(weekdayKeyForDate('2024-01-06')).toBe('sat')
    expect(weekdayKeyForDate('2024-01-07')).toBe('sun')
  })
})

describe('zonedNow', () => {
  it('reports date/time in the shop timezone (UTC-5)', () => {
    // 15:15 UTC → 10:15 in Bogota, same calendar day
    expect(zonedNow(new Date('2024-01-01T15:15:00Z'), 'America/Bogota')).toEqual({
      dateISO: '2024-01-01',
      minutes: 10 * 60 + 15,
    })
  })

  it('rolls the calendar date back across the UTC/Bogota boundary', () => {
    // 02:00 UTC on Jan 2 → 21:00 on Jan 1 in Bogota
    expect(zonedNow(new Date('2024-01-02T02:00:00Z'), 'America/Bogota')).toEqual({
      dateISO: '2024-01-01',
      minutes: 21 * 60,
    })
  })
})

describe('intervalsForDate / isClosedOn', () => {
  it('returns no intervals on closed weekdays and holidays', () => {
    expect(intervalsForDate(hours, '2024-01-07')).toEqual([]) // Sunday
    expect(intervalsForDate(hours, '2024-01-03')).toEqual([]) // holiday
    expect(isClosedOn(hours, '2024-01-07')).toBe(true)
    expect(isClosedOn(hours, '2024-01-01')).toBe(false)
  })
})

describe('availableSlots', () => {
  const now = new Date('2024-01-01T15:15:00Z') // Monday 10:15 Bogota

  it('lists every slot that fits a 30-min service on a future day', () => {
    const slots = availableSlots({
      hours,
      durationMinutes: 30,
      dateISO: '2024-01-08', // next Monday
      now,
    })
    expect(slots).toEqual(['09:00', '09:30', '10:00', '10:30', '11:00', '11:30'])
  })

  it('only lists slots where a longer service fits before closing', () => {
    const slots = availableSlots({
      hours,
      durationMinutes: 45,
      dateISO: '2024-01-08',
      now,
    })
    // last start is 11:00 (11:00 + 45 = 11:45 ≤ 12:00); 11:30 would overflow
    expect(slots).toEqual(['09:00', '09:30', '10:00', '10:30', '11:00'])
  })

  it('excludes past times on the current day (shop timezone)', () => {
    const slots = availableSlots({
      hours,
      durationMinutes: 30,
      dateISO: '2024-01-01',
      now, // 10:15 Bogota
    })
    expect(slots).toEqual(['10:30', '11:00', '11:30'])
  })

  it('respects lead time', () => {
    const slots = availableSlots({
      hours,
      durationMinutes: 30,
      dateISO: '2024-01-01',
      now,
      leadMinutes: 60, // earliest bookable = 11:15
    })
    expect(slots).toEqual(['11:30'])
  })

  it('returns nothing on closed days or past dates', () => {
    expect(availableSlots({ hours, durationMinutes: 30, dateISO: '2024-01-07', now })).toEqual([])
    expect(availableSlots({ hours, durationMinutes: 30, dateISO: '2023-12-31', now })).toEqual([])
    expect(availableSlots({ hours, durationMinutes: 30, dateISO: '2024-01-03', now })).toEqual([])
  })
})

describe('upcomingOpenDates', () => {
  it('skips closed days and returns the next open dates', () => {
    const now = new Date('2024-01-07T15:00:00Z') // Sunday (closed)
    expect(upcomingOpenDates(hours, now, 3)).toEqual(['2024-01-08', '2024-01-09', '2024-01-10'])
  })
})

describe('getOpenState', () => {
  it('reports open now with the closing time', () => {
    const now = new Date('2024-01-01T15:15:00Z') // Monday 10:15 Bogota
    expect(getOpenState(hours, now)).toEqual({ open: true, closesAt: '12:00' })
  })

  it('reports closed and when it opens next (tomorrow)', () => {
    const now = new Date('2024-01-07T15:00:00Z') // Sunday 10:00 Bogota
    expect(getOpenState(hours, now)).toEqual({
      open: false,
      nextOpen: { dateISO: '2024-01-08', time: '09:00', dayOffset: 1 },
    })
  })

  it('reports closed and opening later the same day before hours', () => {
    const now = new Date('2024-01-01T12:00:00Z') // Monday 07:00 Bogota (before 09:00)
    expect(getOpenState(hours, now)).toEqual({
      open: false,
      nextOpen: { dateISO: '2024-01-01', time: '09:00', dayOffset: 0 },
    })
  })
})
