import { describe, expect, it } from 'vitest'
import { interpolate, resolveLocale } from './locale'

describe('locale helpers', () => {
  it('resolves named packages', () => {
    expect(resolveLocale('en').empty.description).toBe('No data')
    expect(resolveLocale('zh-CN').pagination.goto).toBe('前往')
    expect(resolveLocale().locale).toBe('zh-CN')
  })

  it('interpolates template tokens', () => {
    expect(interpolate('共 {total} 条', { total: 42 })).toBe('共 42 条')
    expect(interpolate('{size} 条/页', { size: 20 })).toBe('20 条/页')
  })
})
