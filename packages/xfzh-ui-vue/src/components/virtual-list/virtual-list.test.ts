import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfVirtualList from './VirtualList.vue'
import { listHeight, visibleRange } from './virtual-list'

describe('virtual-list helpers', () => {
  it('computes visible range with overscan', () => {
    expect(visibleRange(0, 300, 40, 100, 2)).toEqual({ start: 0, end: 11 })
    expect(visibleRange(400, 300, 40, 100, 2)).toEqual({ start: 8, end: 21 })
    // clamps at end of list
    expect(visibleRange(4000, 300, 40, 100, 2)).toEqual({ start: 98, end: 100 })
    expect(visibleRange(0, 300, 40, 0, 2)).toEqual({ start: 0, end: 0 })
  })

  it('computes total height', () => {
    expect(listHeight(100, 40)).toBe(4000)
    expect(listHeight(0, 40)).toBe(0)
  })
})

describe('XfVirtualList', () => {
  const items = Array.from({ length: 1000 }, (_, i) => `item-${i}`)

  it('only renders a window of items', () => {
    const wrapper = mount(XfVirtualList, {
      props: { items, itemHeight: 40, height: 300, overscan: 2 },
    })
    const rendered = wrapper.findAll('.xf-virtual-list__item').length
    expect(rendered).toBeLessThan(30)
    expect(wrapper.find('.xf-virtual-list__spacer').attributes('style')).toContain('height: 40000px')
    expect(wrapper.text()).toContain('item-0')
  })

  it('updates window on scroll', async () => {
    const wrapper = mount(XfVirtualList, {
      props: { items, itemHeight: 40, height: 300, overscan: 2 },
    })
    const scroller = wrapper.find('.xf-virtual-list')
    const el = scroller.element as HTMLElement
    el.scrollTop = 400
    await scroller.trigger('scroll')
    expect(wrapper.emitted('scroll')?.[0]?.[0]).toMatchObject({ scrollTop: 400, index: 10 })
    expect(wrapper.text()).toContain('item-8')
    expect(wrapper.text()).not.toContain('item-0')
  })

  it('shows empty state', () => {
    const wrapper = mount(XfVirtualList, { props: { items: [], emptyText: '没有数据' } })
    expect(wrapper.find('.xf-virtual-list__empty').text()).toBe('没有数据')
  })
})
