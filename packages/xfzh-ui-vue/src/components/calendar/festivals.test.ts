import { describe, expect, it } from 'vitest'
import { resolveFestival } from './festivals'

const all = ['public', 'traditional', 'solar-term', 'memorial'] as const

function on(year: number, month: number, day: number) {
  return resolveFestival(new Date(year, month - 1, day), [...all])?.name ?? ''
}

describe('calendar festivals', () => {
  it('marks lunar festivals and the day before spring festival', () => {
    expect(on(2024, 2, 10)).toBe('春节')
    expect(on(2024, 2, 9)).toBe('除夕')
    expect(on(2025, 1, 29)).toBe('春节')
    expect(on(2026, 2, 17)).toBe('春节')
    expect(on(2024, 6, 10)).toBe('端午节')
    expect(on(2026, 9, 25)).toBe('中秋节')
  })

  it('marks solar terms and public holidays', () => {
    expect(on(2024, 2, 4)).toBe('立春')
    expect(on(2026, 2, 4)).toBe('立春')
    expect(on(2026, 4, 5)).toBe('清明')
    expect(on(2026, 9, 23)).toBe('秋分')
    expect(on(2026, 1, 1)).toBe('元旦')
    expect(on(2026, 10, 1)).toBe('国庆节')
    expect(on(2026, 9, 10)).toBe('教师节')
  })

  it('can keep only one kind and still accept an extra date', () => {
    const term = resolveFestival(new Date(2026, 8, 10), ['solar-term'])
    expect(term).toBeNull()
    const extra = resolveFestival(new Date(2026, 8, 24), [], [{ name: '发布', date: '09-24' }])
    expect(extra?.name).toBe('发布')
  })
})
