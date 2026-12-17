import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfLogViewer from './LogViewer.vue'
import { filterLogs, normalizeLogs, parseLogLine } from './log-viewer'

describe('log-viewer helpers', () => {
  it('detects level and time from a line', () => {
    const parsed = parseLogLine('2026-12-17 10:00:01 [ERROR] request failed')
    expect(parsed.level).toBe('error')
    expect(parsed.time).toBe('2026-12-17 10:00:01')
    expect(parsed.message).toBe('[ERROR] request failed')
    expect(parseLogLine('WARN slow query').level).toBe('warn')
    expect(parseLogLine('server started').level).toBe('other')
  })

  it('normalizes structured entries', () => {
    const lines = normalizeLogs([
      { level: 'fatal', message: 'boom', time: '10:00' },
      { message: 'plain' },
    ])
    expect(lines[0].level).toBe('error')
    expect(lines[0].raw).toBe('10:00 boom')
    expect(lines[1].raw).toBe('plain')
    expect(lines[1].level).toBe('other')
  })

  it('filters by level and keyword', () => {
    const lines = normalizeLogs('INFO ok\nERROR bad\nWARN careful')
    expect(filterLogs(lines, { level: 'error' })).toHaveLength(1)
    expect(filterLogs(lines, { keyword: 'CA' })).toHaveLength(1)
    expect(filterLogs(lines, { level: 'all', keyword: '' })).toHaveLength(3)
  })
})

describe('XfLogViewer', () => {
  it('renders lines and level chips with counts', () => {
    const wrapper = mount(XfLogViewer, {
      props: { logs: ['INFO start', 'ERROR crash', 'WARN slow'], showToolbar: true },
    })
    expect(wrapper.findAll('.xf-log-viewer__row').length).toBe(3)
    const chips = wrapper.findAll('.xf-log-viewer__level')
    expect(chips.map((chip) => chip.text())).toEqual(['全部 3', '错误 1', '警告 1', '信息 1'])
  })

  it('filters by level when clicking a chip', async () => {
    const wrapper = mount(XfLogViewer, {
      props: { logs: ['INFO start', 'ERROR crash', 'WARN slow'] },
    })
    await wrapper.findAll('.xf-log-viewer__level')[1].trigger('click')
    expect(wrapper.findAll('.xf-log-viewer__row').length).toBe(1)
    expect(wrapper.emitted('update:level')?.[0]).toEqual(['error'])
  })

  it('filters by keyword input', async () => {
    const wrapper = mount(XfLogViewer, {
      props: { logs: ['INFO start', 'ERROR crash'] },
    })
    await wrapper.find('.xf-log-viewer__search-input').setValue('crash')
    expect(wrapper.findAll('.xf-log-viewer__row').length).toBe(1)
    expect(wrapper.emitted('update:keyword')?.[0]).toEqual(['crash'])
  })

  it('shows empty state when nothing matches', async () => {
    const wrapper = mount(XfLogViewer, { props: { logs: ['INFO start'] } })
    await wrapper.find('.xf-log-viewer__search-input').setValue('missing')
    expect(wrapper.find('.xf-log-viewer__empty').text()).toBe('暂无日志')
  })
})
