import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfJsonViewer from './JsonViewer.vue'
import { childEntries, formatPrimitive, joinPath, jsonTypeOf, parseJsonInput, prettyValue } from './json-viewer'

describe('json-viewer helpers', () => {
  it('parses JSON strings and keeps plain strings', () => {
    expect(parseJsonInput('{"a":1}').value).toEqual({ a: 1 })
    expect(parseJsonInput('[1,2]').value).toEqual([1, 2])
    expect(parseJsonInput('hello').value).toBe('hello')
    expect(parseJsonInput('').value).toBeUndefined()
    expect(parseJsonInput({ a: 1 }).value).toEqual({ a: 1 })
  })

  it('detects types and builds child entries', () => {
    expect(jsonTypeOf(null)).toBe('null')
    expect(jsonTypeOf([])).toBe('array')
    expect(jsonTypeOf({})).toBe('object')
    expect(childEntries([1, 2])).toEqual([['0', 1], ['1', 2]])
    expect(childEntries({ a: 1 })).toEqual([['a', 1]])
  })

  it('formats primitives and paths', () => {
    expect(formatPrimitive('x')).toBe('"x"')
    expect(formatPrimitive(3)).toBe('3')
    expect(formatPrimitive(true)).toBe('true')
    expect(joinPath('$', 'a', false)).toBe('$.a')
    expect(joinPath('$', '0', true)).toBe('$[0]')
    expect(prettyValue({ a: 1 })).toContain('"a": 1')
  })
})

describe('XfJsonViewer', () => {
  const data = {
    name: 'xfzh',
    version: 1,
    tags: ['ui', 'vue'],
    nested: { deep: { value: true } },
  }

  it('renders root and respects default expand depth', () => {
    const wrapper = mount(XfJsonViewer, { props: { data, defaultExpandDepth: 1 } })
    expect(wrapper.find('.xf-json-viewer__title').text()).toBe('root')
    expect(wrapper.text()).toContain('"name"')
    // nested is at depth 1, collapsed (depth 1 >= 1)
    expect(wrapper.text()).not.toContain('"deep"')
  })

  it('expands and collapses all', async () => {
    const wrapper = mount(XfJsonViewer, { props: { data, defaultExpandDepth: 1 } })
    const tools = wrapper.findAll('.xf-json-viewer__tool')
    await tools[0].trigger('click')
    expect(wrapper.text()).toContain('"value"')
    await tools[1].trigger('click')
    expect(wrapper.text()).not.toContain('"name"')
  })

  it('toggles a node on row click', async () => {
    const wrapper = mount(XfJsonViewer, { props: { data: { a: { b: 1 } }, defaultExpandDepth: 1 } })
    expect(wrapper.text()).not.toContain('"b"')
    await wrapper.findAll('.xf-json-node__row')[1].trigger('click')
    expect(wrapper.text()).toContain('"b"')
  })

  it('shows empty state for undefined data', () => {
    const wrapper = mount(XfJsonViewer, { props: { data: undefined } })
    expect(wrapper.find('.xf-json-viewer__empty').text()).toBe('暂无数据')
  })

  it('emits copy with path when copying a node', async () => {
    const wrapper = mount(XfJsonViewer, { props: { data: { a: { b: 1 } } } })
    await wrapper.find('.xf-json-node__copy').trigger('click')
    expect(wrapper.emitted('copy')?.[0]?.[0]).toMatchObject({ path: '$', value: { a: { b: 1 } } })
  })

  it('truncates long strings when maxStringLength is set', () => {
    const wrapper = mount(XfJsonViewer, { props: { data: { text: 'abcdefghij' }, maxStringLength: 4 } })
    expect(wrapper.text()).toContain('"abcd"')
    expect(wrapper.find('.xf-json-node__trim').exists()).toBe(true)
  })
})
