import { mount, flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import XfProTable from './ProTable.vue'
import { createInitialProQuery, normalizeResult } from './pro-table'

const fields = [
  { name: 'keyword', label: '关键字' },
  { name: 'status', label: '状态', type: 'select' as const, options: [{ label: '启用', value: 'on' }] },
]

const columns = [
  { key: 'name', title: '名称' },
  { key: 'status', title: '状态' },
]

describe('pro-table helpers', () => {
  it('creates initial query from fields', () => {
    expect(createInitialProQuery(fields)).toEqual({ keyword: '', status: '' })
    expect(createInitialProQuery([{ name: 'range', type: 'daterange' }, { name: 'tags', type: 'select', multiple: true }])).toEqual({
      range: [],
      tags: [],
    })
  })

  it('normalizes results', () => {
    expect(normalizeResult(undefined)).toEqual({ data: [], total: 0 })
    expect(normalizeResult([{ id: 1 }])).toEqual({ data: [{ id: 1 }], total: 1 })
    expect(normalizeResult({ data: [{ id: 1 }], total: 5 })).toEqual({ data: [{ id: 1 }], total: 5 })
  })
})

describe('XfProTable', () => {
  it('requests data on mount and renders rows', async () => {
    const request = vi.fn().mockResolvedValue({
      data: [{ id: 1, name: '溪浮', status: '启用' }],
      total: 1,
    })
    const wrapper = mount(XfProTable, {
      props: { fields, columns, request },
      global: { stubs: { XfSelect: true, XfDatePicker: true } },
    })
    await flushPromises()
    expect(request).toHaveBeenCalledTimes(1)
    expect(request.mock.calls[0][0]).toMatchObject({ page: 1, pageSize: 10 })
    expect(wrapper.text()).toContain('溪浮')
  })

  it('refetches with query and resets page on search', async () => {
    const request = vi.fn().mockResolvedValue({ data: [], total: 0 })
    const wrapper = mount(XfProTable, {
      props: { fields, columns, request },
      global: { stubs: { XfSelect: true, XfDatePicker: true } },
    })
    await flushPromises()
    await wrapper.find('form').trigger('submit')
    await flushPromises()
    expect(request).toHaveBeenCalledTimes(2)
    expect(wrapper.emitted('query-change')).toBeTruthy()
  })

  it('shows static data when no request is given', () => {
    const wrapper = mount(XfProTable, {
      props: {
        fields: [],
        columns,
        data: [
          { id: 1, name: 'A', status: 'on' },
          { id: 2, name: 'B', status: 'off' },
        ],
      },
    })
    expect(wrapper.text()).toContain('A')
    expect(wrapper.findAll('tbody tr').length).toBe(2)
  })
})
