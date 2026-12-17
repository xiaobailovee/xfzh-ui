import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfQueryFilter from './QueryFilter.vue'
import { buildQueryDefaults, compactQuery, visibleQueryFields, type XfQueryField } from './query-filter'

const fields: XfQueryField[] = [
  { name: 'keyword', label: '关键字', type: 'input' },
  { name: 'status', label: '状态', type: 'select', options: [{ label: '启用', value: 'on' }, { label: '停用', value: 'off' }] },
  { name: 'level', label: '级别', type: 'select', options: [{ label: '高', value: 'high' }, { label: '低', value: 'low' }] },
  { name: 'date', label: '日期', type: 'date' },
  { name: 'owner', label: '负责人', type: 'input' },
  { name: 'region', label: '区域', type: 'input' },
]

describe('query-filter helpers', () => {
  it('builds defaults', () => {
    expect(buildQueryDefaults([{ name: 'a' }, { name: 'b', type: 'daterange' }, { name: 'c', type: 'select', multiple: true }])).toEqual({
      a: '',
      b: [],
      c: [],
    })
  })

  it('limits visible fields when collapsed', () => {
    expect(visibleQueryFields(fields, 4, 1).map((f) => f.name)).toEqual(['keyword', 'status', 'level', 'date'])
    expect(visibleQueryFields(fields, 4, 2)).toHaveLength(6)
    expect(visibleQueryFields([{ name: 'x', alwaysShow: true }, ...fields], 4, 1).map((f) => f.name)).toContain('x')
  })

  it('drops empty values from compact query', () => {
    expect(compactQuery({ a: '', b: 'x', c: [], d: null, e: undefined, f: 0 })).toEqual({ b: 'x', f: 0 })
  })
})

describe('XfQueryFilter', () => {
  it('collapses to one row by default and expands on click', async () => {
    const wrapper = mount(XfQueryFilter, {
      props: { fields, modelValue: {}, defaultCollapsed: true },
      global: { stubs: { XfDatePicker: true, XfSelect: true } },
    })
    expect(wrapper.findAll('.xf-query-filter__field').length).toBe(4)
    expect(wrapper.find('.xf-query-filter__link').text()).toContain('展开全部')
    await wrapper.find('.xf-query-filter__link').trigger('click')
    expect(wrapper.findAll('.xf-query-filter__field').length).toBe(6)
  })

  it('shows all fields when not collapsible', () => {
    const wrapper = mount(XfQueryFilter, {
      props: { fields, modelValue: {}, collapsible: false },
      global: { stubs: { XfDatePicker: true, XfSelect: true } },
    })
    expect(wrapper.findAll('.xf-query-filter__field').length).toBe(6)
    expect(wrapper.find('.xf-query-filter__link').exists()).toBe(false)
  })

  it('emits search with compact model on submit', async () => {
    const wrapper = mount(XfQueryFilter, {
      props: { fields, modelValue: { keyword: 'abc', status: '', level: '' } },
      global: { stubs: { XfDatePicker: true, XfSelect: true } },
    })
    await wrapper.find('form').trigger('submit')
    expect(wrapper.emitted('search')?.[0]).toEqual([{ keyword: 'abc' }])
  })

  it('resets to defaults on reset', async () => {
    const wrapper = mount(XfQueryFilter, {
      props: { fields, modelValue: { keyword: 'abc' } },
      global: { stubs: { XfDatePicker: true, XfSelect: true } },
    })
    await wrapper.findAll('.xf-query-filter__btn')[0].trigger('click')
    expect(wrapper.emitted('reset')).toBeTruthy()
    const reset = wrapper.emitted('reset')?.[0]?.[0] as Record<string, unknown>
    expect(reset.keyword).toBeUndefined()
  })
})
