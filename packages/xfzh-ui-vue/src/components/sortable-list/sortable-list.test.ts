import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfSortableList from './SortableList.vue'
import { itemKeyOf, moveItem, moveItemByKey, reorder } from './sortable-list'

describe('sortable-list helpers', () => {
  it('moves an item within a list', () => {
    expect(moveItem(['a', 'b', 'c'], 0, 2)).toEqual(['b', 'c', 'a'])
    expect(moveItem(['a', 'b', 'c'], 2, 0)).toEqual(['c', 'a', 'b'])
    expect(moveItem(['a', 'b'], 0, 0)).toEqual(['a', 'b'])
    expect(moveItem(['a', 'b'], 5, 0)).toEqual(['a', 'b'])
  })

  it('moves by key and computes insert index', () => {
    const list = [{ key: 'a' }, { key: 'b' }, { key: 'c' }]
    expect(moveItemByKey(list, 'a', 'c', (item) => item.key).map((i) => i.key)).toEqual(['b', 'c', 'a'])
    expect(reorder([0, 1, 2, 3], 0, 3)).toEqual([1, 2, 0, 3])
    expect(reorder([0, 1, 2, 3], 3, 1)).toEqual([0, 3, 1, 2])
  })

  it('derives keys from index when missing', () => {
    expect(itemKeyOf({}, 3)).toBe(3)
    expect(itemKeyOf({ key: 'x' }, 0)).toBe('x')
  })
})

describe('XfSortableList', () => {
  const items = [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }, { key: 'c', label: 'C' }]

  it('renders items and empty state', () => {
    const wrapper = mount(XfSortableList, { props: { modelValue: items } })
    expect(wrapper.findAll('.xf-sortable-list__item').length).toBe(3)
    expect(wrapper.text()).toContain('A')
    const empty = mount(XfSortableList, { props: { modelValue: [] } })
    expect(empty.find('.xf-sortable-list__empty').text()).toBe('暂无项目')
  })

  it('moves items with arrow buttons and emits update', async () => {
    const wrapper = mount(XfSortableList, { props: { modelValue: items } })
    const firstItem = wrapper.findAll('.xf-sortable-list__item')[0]
    const buttons = firstItem.findAll('.xf-sortable-list__action')
    await buttons[1].trigger('click')
    const emitted = wrapper.emitted('update:modelValue')?.[0]?.[0] as typeof items
    expect(emitted.map((i) => i.key)).toEqual(['b', 'a', 'c'])
    expect(wrapper.emitted('move')?.[0]?.[0]).toMatchObject({ from: 0, to: 1 })
  })

  it('supports keyboard reordering', async () => {
    const wrapper = mount(XfSortableList, { props: { modelValue: items } })
    const last = wrapper.findAll('.xf-sortable-list__item')[2]
    await last.trigger('keydown', { key: 'ArrowUp' })
    const emitted = wrapper.emitted('update:modelValue')?.[0]?.[0] as typeof items
    expect(emitted.map((i) => i.key)).toEqual(['a', 'c', 'b'])
  })

  it('does not move disabled items or first item further up', async () => {
    const wrapper = mount(XfSortableList, {
      props: { modelValue: [{ key: 'a', label: 'A' }, { key: 'b', label: 'B', disabled: true }] },
    })
    const buttons = wrapper.findAll('.xf-sortable-list__action')
    expect(buttons[0].attributes('disabled')).toBeDefined()
    const second = wrapper.findAll('.xf-sortable-list__item')[1]
    await second.trigger('keydown', { key: 'ArrowUp' })
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })
})
