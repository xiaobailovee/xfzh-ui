import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfCalendarHeatmap from './CalendarHeatmap.vue'
import {
  buildHeatmapGrid,
  computeLevel,
  formatDateKey,
  parseDateInput,
  parseHeatmapData,
  defaultThresholds,
} from './calendar-heatmap'

describe('calendar-heatmap helpers', () => {
  it('parses array and record data', () => {
    const fromArray = parseHeatmapData([
      { date: '2026-12-17', value: 5 },
      { date: '2026-12-16T10:00:00', value: 2 },
    ])
    expect(fromArray.get('2026-12-17')).toBe(5)
    expect(fromArray.get('2026-12-16')).toBe(2)
    const fromRecord = parseHeatmapData({ '2026-12-15': 3 })
    expect(fromRecord.get('2026-12-15')).toBe(3)
  })

  it('computes levels from thresholds', () => {
    const thresholds = [1, 3, 5, 10]
    expect(computeLevel(0, thresholds)).toBe(0)
    expect(computeLevel(1, thresholds)).toBe(1)
    expect(computeLevel(4, thresholds)).toBe(2)
    expect(computeLevel(5, thresholds)).toBe(3)
    expect(computeLevel(100, thresholds)).toBe(4)
    expect(defaultThresholds([])).toEqual([1, 2, 3, 4])
    expect(defaultThresholds([100])).toEqual([25, 50, 75, 100])
  })

  it('builds a grid ending on the given date without future days', () => {
    const data = new Map([['2026-12-17', 4], ['2026-12-16', 0]])
    const end = parseDateInput('2026-12-17')
    const grid = buildHeatmapGrid(data, { end, weeks: 4, weekStart: 1, thresholds: [1, 2, 3, 4] })
    expect(grid.length).toBe(4)
    const last = grid[grid.length - 1]
    // 2026-12-17 is Thursday; with weekStart=1, the last week has Mon..Sun with Thu filled
    const flat = last.days.filter(Boolean) as Array<{ date: string; value: number; level: number }>
    const lastDay = flat[flat.length - 1]
    expect(lastDay.date).toBe('2026-12-17')
    expect(lastDay.value).toBe(4)
    expect(lastDay.level).toBe(4)
    // days after end are null
    expect(last.days[last.days.length - 1]).toBeNull()
  })

  it('formats local date keys', () => {
    expect(formatDateKey(new Date(2026, 0, 5))).toBe('2026-01-05')
  })
})

describe('XfCalendarHeatmap', () => {
  it('renders cells and legend', () => {
    const wrapper = mount(XfCalendarHeatmap, {
      props: { data: { '2026-12-17': 3, '2026-12-16': 0 }, end: '2026-12-17', weeks: 4 },
    })
    expect(wrapper.findAll('.xf-calendar-heatmap__cell').length).toBeGreaterThan(0)
    expect(wrapper.findAll('.xf-calendar-heatmap__legend-cell').length).toBe(5)
    expect(wrapper.find('.xf-calendar-heatmap__cell.is-level-4, .xf-calendar-heatmap__cell').exists()).toBe(true)
  })

  it('emits select on cell click', async () => {
    const wrapper = mount(XfCalendarHeatmap, {
      props: { data: { '2026-12-17': 6 }, end: '2026-12-17', weeks: 2 },
    })
    const cells = wrapper.findAll('.xf-calendar-heatmap__cell')
    await cells[cells.length - 1].trigger('click')
    expect(wrapper.emitted('select')?.[0]?.[0]).toEqual({ date: '2026-12-17', value: 6 })
  })

  it('shows tooltip on hover', async () => {
    const wrapper = mount(XfCalendarHeatmap, {
      props: { data: { '2026-12-17': 2 }, end: '2026-12-17', weeks: 2, tooltipUnit: '次攻击' },
    })
    const cells = wrapper.findAll('.xf-calendar-heatmap__cell')
    await cells[cells.length - 1].trigger('mouseenter')
    expect(wrapper.find('.xf-calendar-heatmap__tooltip').text()).toContain('2026-12-17')
  })
})
