import { describe, expect, it } from 'vitest'
import { buildMonthGrid, dateFromIsoWeek, formatDate, isoWeek, parseDate } from './datetime'

describe('datetime', () => {
  it('round-trips a date time and formats a quarter', () => {
    const date = new Date(2026, 8, 15, 9, 30, 5)
    const pattern = 'YYYY-MM-DD HH:mm:ss'
    expect(formatDate(date, pattern)).toBe('2026-09-15 09:30:05')
    expect(parseDate('2026-09-15 09:30:05', pattern)?.getTime()).toBe(date.getTime())
    expect(formatDate(new Date(2026, 0, 15), 'YYYY-[Q]Q')).toBe('2026-Q1')
  })

  it('uses the ISO week that contains 4 January', () => {
    expect(isoWeek(new Date(2026, 0, 1))).toEqual({ year: 2026, week: 1 })
    const monday = dateFromIsoWeek(2026, 1)
    expect(monday.getFullYear()).toBe(2025)
    expect(monday.getMonth()).toBe(11)
    expect(monday.getDate()).toBe(29)
  })

  it('builds a six-week grid starting on the configured weekday', () => {
    const grid = buildMonthGrid(new Date(2026, 8, 1), 1)
    expect(grid).toHaveLength(42)
    expect(grid[0].getDay()).toBe(1)
  })

  it('rejects a calendar day that does not exist', () => {
    expect(parseDate('2026-02-31', 'YYYY-MM-DD')).toBeNull()
  })
})
