import { describe, expect, it } from 'vitest'
import { parseHolidays } from './holidays'

describe('parseHolidays', () => {
  it('keeps valid rows and lets a later date win', () => {
    const list = parseHolidays([
      { date: '2026-09-26', type: 'rest' },
      { date: '2026-02-31', type: 'rest' },
      { date: '2026-09-20', type: 'off' },
      { date: 'bad', type: 'rest' },
      { date: '2026-09-26', type: 'work' },
    ])
    expect(list).toEqual([{ date: '2026-09-26', type: 'work' }])
  })

  it('parses a JSON string', () => {
    expect(parseHolidays('[{"date":"2026-09-27","type":"rest"}]')).toEqual([
      { date: '2026-09-27', type: 'rest' },
    ])
  })

  it('rejects text that is not JSON', () => {
    expect(() => parseHolidays('{')).toThrow('文件不是合法的 JSON')
  })

  it('rejects a value that is not an array', () => {
    expect(() => parseHolidays('{}')).toThrow('放假安排需要是数组')
  })
})
