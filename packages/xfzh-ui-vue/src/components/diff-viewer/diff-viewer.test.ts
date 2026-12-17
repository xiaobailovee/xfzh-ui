import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfDiffViewer from './DiffViewer.vue'
import { collapseContext, diffLines, diffStats, diffWords, normalizeDiffInput } from './diff-viewer'

describe('diff-viewer helpers', () => {
  it('diffs lines with LCS', () => {
    const rows = diffLines(['a', 'b', 'c'], ['a', 'x', 'c'])
    expect(rows.map((r) => r.type)).toEqual(['equal', 'remove', 'add', 'equal'])
    expect(diffStats(rows)).toEqual({ additions: 1, deletions: 1 })
  })

  it('handles pure additions and empty inputs', () => {
    expect(diffLines([], ['a', 'b']).map((r) => r.type)).toEqual(['add', 'add'])
    expect(diffLines(['a'], []).map((r) => r.type)).toEqual(['remove'])
    expect(diffLines([], [])).toEqual([])
    expect(normalizeDiffInput('')).toEqual([])
    expect(normalizeDiffInput('a\r\nb')).toEqual(['a', 'b'])
  })

  it('diffs words into segments', () => {
    const { oldSegments, newSegments } = diffWords('const a = 1', 'const a = 2')
    expect(oldSegments.some((s) => s.type === 'remove' && s.text === '1')).toBe(true)
    expect(newSegments.some((s) => s.type === 'add' && s.text === '2')).toBe(true)
    expect(oldSegments.map((s) => s.text).join('')).toBe('const a = 1')
    expect(newSegments.map((s) => s.text).join('')).toBe('const a = 2')
  })

  it('collapses unchanged context', () => {
    const rows = diffLines(
      Array.from({ length: 10 }, (_, i) => `line ${i}`),
      Array.from({ length: 10 }, (_, i) => (i === 5 ? 'changed' : `line ${i}`)),
    )
    const chunks = collapseContext(rows, 1)
    expect(chunks.some((c) => c.type === 'gap')).toBe(true)
    const gap = chunks.find((c) => c.type === 'gap')
    expect(gap && gap.type === 'gap' && gap.count).toBeGreaterThan(0)
  })
})

describe('XfDiffViewer', () => {
  it('renders added and removed lines with stats', () => {
    const wrapper = mount(XfDiffViewer, {
      props: { oldText: 'a\nb\nc', newText: 'a\nx\nc', title: '变更对比' },
    })
    expect(wrapper.find('.xf-diff-viewer__title').text()).toBe('变更对比')
    expect(wrapper.findAll('.xf-diff-viewer__row--remove').length).toBe(1)
    expect(wrapper.findAll('.xf-diff-viewer__row--add').length).toBe(1)
    expect(wrapper.find('.xf-diff-viewer__stat--add').text()).toBe('+1')
    expect(wrapper.find('.xf-diff-viewer__stat--del').text()).toBe('-1')
  })

  it('collapses far away equal lines and expands a gap on click', async () => {
    const oldText = Array.from({ length: 12 }, (_, i) => `line ${i}`).join('\n')
    const newText = Array.from({ length: 12 }, (_, i) => (i === 6 ? 'changed' : `line ${i}`)).join('\n')
    const wrapper = mount(XfDiffViewer, { props: { oldText, newText, context: 1 } })
    expect(wrapper.find('.xf-diff-viewer__gap-btn').exists()).toBe(true)
    const before = wrapper.findAll('.xf-diff-viewer__row').length
    await wrapper.find('.xf-diff-viewer__gap-btn').trigger('click')
    expect(wrapper.findAll('.xf-diff-viewer__row').length).toBeGreaterThan(before)
    expect(wrapper.emitted('toggle-gap')).toBeTruthy()
  })

  it('only shows changed rows when onlyChanges is set', () => {
    const wrapper = mount(XfDiffViewer, {
      props: { oldText: 'a\nb\nc', newText: 'a\nx\nc', onlyChanges: true },
    })
    expect(wrapper.findAll('.xf-diff-viewer__row--equal').length).toBe(0)
  })

  it('ignores case and whitespace when configured', () => {
    const wrapper = mount(XfDiffViewer, {
      props: { oldText: 'Hello  World', newText: 'hello world', ignoreWhitespace: true, ignoreCase: true, title: '忽略差异' },
    })
    expect(wrapper.find('.xf-diff-viewer__stat--add').text()).toBe('+0')
    expect(wrapper.find('.xf-diff-viewer__stat--del').text()).toBe('-0')
  })
})
