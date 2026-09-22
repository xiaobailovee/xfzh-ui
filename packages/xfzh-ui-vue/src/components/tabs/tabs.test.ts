import { h, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfTabs from './Tabs.vue'
import XfTabPane from './TabPane.vue'
import type { XfTabItemData } from './tabs'

describe('XfTabs', () => {
  it('renders items and switches on click', async () => {
    const items: XfTabItemData[] = [
      { name: 'a', label: '札记', content: '甲' },
      { name: 'b', label: '文库', content: '乙' },
    ]
    const wrapper = mount(XfTabs, { props: { items, modelValue: 'a' } })
    expect(wrapper.get('.xf-tabs__tab.is-active').text()).toContain('札记')
    expect(wrapper.get('.xf-tabs__panel').text()).toBe('甲')
    await wrapper.findAll('.xf-tabs__tab')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b'])
    expect(wrapper.emitted('tab-change')?.[0]).toEqual(['b'])
  })

  it('does not select a disabled tab', async () => {
    const wrapper = mount(XfTabs, {
      props: {
        items: [
          { name: 'a', label: '可用' },
          { name: 'b', label: '禁用', disabled: true },
        ],
        modelValue: 'a',
      },
    })
    await wrapper.findAll('.xf-tabs__tab')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('emits add and remove when editable', async () => {
    const wrapper = mount(XfTabs, {
      props: {
        editable: true,
        items: [
          { name: 'a', label: '甲' },
          { name: 'b', label: '乙' },
        ],
        modelValue: 'a',
      },
    })
    await wrapper.get('.xf-tabs__add').trigger('click')
    expect(wrapper.emitted('tab-add')).toHaveLength(1)
    await wrapper.get('.xf-tabs__close').trigger('click')
    expect(wrapper.emitted('tab-remove')?.[0]).toEqual(['a'])
    expect(wrapper.emitted('edit')?.[1]).toEqual(['a', 'remove'])
  })

  it('blocks change when beforeLeave returns false', async () => {
    const wrapper = mount(XfTabs, {
      props: {
        items: [
          { name: 'a', label: '甲' },
          { name: 'b', label: '乙' },
        ],
        modelValue: 'a',
        beforeLeave: () => false,
      },
    })
    await wrapper.findAll('.xf-tabs__tab')[1].trigger('click')
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('renders slot panes', async () => {
    const wrapper = mount(XfTabs, {
      props: { modelValue: 'one' },
      slots: {
        default: () => [
          h(XfTabPane, { name: 'one', label: '其一' }, () => '内容一'),
          h(XfTabPane, { name: 'two', label: '其二' }, () => '内容二'),
        ],
      },
    })
    await nextTick()
    expect(wrapper.get('.xf-tabs__tab.is-active').text()).toContain('其一')
    await wrapper.findAll('.xf-tabs__tab')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['two'])
  })

  it('applies type, position and stretch classes', () => {
    const wrapper = mount(XfTabs, {
      props: {
        type: 'card',
        tabPosition: 'left',
        stretch: true,
        items: [{ name: 'a', label: '甲' }],
      },
    })
    expect(wrapper.classes()).toContain('xf-tabs--card')
    expect(wrapper.classes()).toContain('xf-tabs--left')
    expect(wrapper.classes()).toContain('is-stretch')
  })
})
