import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfPagination from './Pagination.vue'

describe('XfPagination', () => {
  it('defaults to 10 per page with conventional size options', () => {
    const wrapper = mount(XfPagination, { props: { total: 95 } })
    const select = wrapper.get('.xf-pagination__size')
    const values = wrapper.findAll('.xf-pagination__size option').map((node) => (node.element as HTMLOptionElement).value)
    expect(values).toEqual(['10', '20', '50', '100'])
    expect((select.element as HTMLSelectElement).value).toBe('10')
    expect(wrapper.text()).toContain('共 95 条')
    expect(wrapper.text()).toContain('10 条/页')
  })

  it('uses custom pageSizeOptions and keeps the current size selected', () => {
    const wrapper = mount(XfPagination, {
      props: { total: 80, pageSize: 15, pageSizeOptions: [15, 30, 60] },
    })
    const values = wrapper.findAll('.xf-pagination__size option').map((node) => (node.element as HTMLOptionElement).value)
    expect(values).toEqual(['15', '30', '60'])
    expect((wrapper.get('.xf-pagination__size').element as HTMLSelectElement).value).toBe('15')
  })

  it('merges a custom pageSize into the option list', () => {
    const wrapper = mount(XfPagination, {
      props: { total: 20, pageSize: 8, pageSizeOptions: [10, 20, 50, 100] },
    })
    const values = wrapper.findAll('.xf-pagination__size option').map((node) => (node.element as HTMLOptionElement).value)
    expect(values).toContain('8')
    expect((wrapper.get('.xf-pagination__size').element as HTMLSelectElement).value).toBe('8')
  })

  it('emits change when turning pages', async () => {
    const wrapper = mount(XfPagination, { props: { total: 40, pageSize: 10 } })
    await wrapper.get('[aria-label="下一页"]').trigger('click')
    expect(wrapper.emitted('update:current')?.[0]?.[0]).toBe(2)
    expect(wrapper.emitted('change')?.[0]).toEqual([2, 10])
  })

  it('resets to page 1 when page size changes', async () => {
    const wrapper = mount(XfPagination, { props: { current: 3, total: 80, pageSize: 10 } })
    await wrapper.get('.xf-pagination__size').setValue('20')
    expect(wrapper.emitted('update:pageSize')?.[0]?.[0]).toBe(20)
    expect(wrapper.emitted('update:current')?.[0]?.[0]).toBe(1)
    expect(wrapper.emitted('change')?.[0]).toEqual([1, 20])
  })

  it('hides itself on a single page when asked', () => {
    const wrapper = mount(XfPagination, {
      props: { total: 8, pageSize: 10, hideOnSinglePage: true },
    })
    expect(wrapper.find('nav').exists()).toBe(false)
  })

  it('renders simple mode and a jumper', async () => {
    const wrapper = mount(XfPagination, {
      props: { total: 50, pageSize: 10, simple: true, showQuickJumper: true },
    })
    expect(wrapper.text()).toContain('1 / 5')
    const input = wrapper.get('.xf-pagination__jumper-input')
    await input.setValue('4')
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('change')?.[0]).toEqual([4, 10])
  })
})
