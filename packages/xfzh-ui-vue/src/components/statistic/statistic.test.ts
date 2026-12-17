import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import XfStatistic from './Statistic.vue'
import XfCountdown from './Countdown.vue'
import { formatCountdown, formatStatisticValue } from './statistic'

describe('statistic helpers', () => {
  it('formats grouped numbers and precision', () => {
    expect(formatStatisticValue(1234567.8, { precision: 2 })).toBe('1,234,567.80')
    expect(formatStatisticValue(1280, { groupSeparator: ' ' })).toBe('1 280')
    expect(formatStatisticValue(12.5, { decimalSeparator: ',' })).toBe('12,5')
    expect(formatStatisticValue('暂无')).toBe('暂无')
  })

  it('formats remaining countdown', () => {
    expect(formatCountdown(90_000, 'mm:ss')).toBe('01:30')
    expect(formatCountdown(3_600_000 + 5_000, 'HH:mm:ss')).toBe('01:00:05')
    expect(formatCountdown(90_000_000, 'DD 天 HH:mm:ss')).toBe('01 天 01:00:00')
  })
})

describe('XfStatistic', () => {
  it('renders title and formatted value', async () => {
    const wrapper = mount(XfStatistic, { props: { title: '访问量', value: 1280, precision: 0 } })
    expect(wrapper.text()).toContain('访问量')
    await nextTick()
    expect(wrapper.find('.xf-statistic__value').exists()).toBe(true)
  })

  it('shows placeholder when loading', () => {
    const wrapper = mount(XfStatistic, { props: { value: 12, loading: true } })
    expect(wrapper.classes()).toContain('is-loading')
    expect(wrapper.find('.xf-statistic__value').text()).toBe('—')
  })
})

describe('XfCountdown', () => {
  it('emits finish when deadline is already past', async () => {
    vi.useFakeTimers()
    const wrapper = mount(XfCountdown, { props: { value: Date.now() - 1000, format: 'ss' } })
    await nextTick()
    expect(wrapper.emitted('finish')?.length).toBeGreaterThan(0)
    expect(wrapper.find('.xf-statistic__value').text()).toBe('00')
    vi.useRealTimers()
  })

  it('renders trend direction and text', () => {
    const wrapper = mount(XfStatistic, { props: { title: '访问', value: 10, trend: 'up', trendText: '+12%' } })
    expect(wrapper.find('.xf-statistic__trend').exists()).toBe(true)
    expect(wrapper.find('.xf-statistic__trend--up').exists()).toBe(true)
    expect(wrapper.find('.xf-statistic__trend').text()).toContain('+12%')
    expect(wrapper.find('.xf-statistic__trend .xf-icon').exists()).toBe(true)
  })
})
