import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfList from './List.vue'
import XfListItem from './ListItem.vue'

const ListHost = {
  components: { XfList, XfListItem },
  props: ['listProps', 'itemExtras'],
  template: `
    <xf-list v-bind="listProps">
      <xf-list-item v-for="n in 3" :key="n" :extra="itemExtras ? '第' + n + '项' : undefined">
        列表内容 {{ n }}
      </xf-list-item>
    </xf-list>
  `,
}

describe('XfList', () => {
  it('renders items without header or footer by default', () => {
    const wrapper = mount(ListHost)
    const root = wrapper.find('.xf-list')
    expect(root.classes()).toContain('is-bordered')
    expect(root.classes()).toContain('is-split')
    expect(wrapper.findAll('.xf-list__item')).toHaveLength(3)
    expect(wrapper.find('.xf-list__header').exists()).toBe(false)
    expect(wrapper.find('.xf-list__footer').exists()).toBe(false)
  })

  it('renders header and footer', () => {
    const wrapper = mount(ListHost, {
      props: { listProps: { header: '成员', footer: '共 3 人' } },
    })
    expect(wrapper.find('.xf-list__header')?.text()).toContain('成员')
    expect(wrapper.find('.xf-list__footer')?.text()).toContain('共 3 人')
  })

  it('renders extra content on items', () => {
    const wrapper = mount(ListHost, { props: { itemExtras: true } })
    const extras = wrapper.findAll('.xf-list__extra')
    expect(extras).toHaveLength(3)
    expect(extras[0].text()).toContain('第1项')
  })

  it('applies size to items', () => {
    const wrapper = mount(ListHost, {
      props: { listProps: { size: 'lg', bordered: false, split: false } },
    })
    const root = wrapper.find('.xf-list')
    expect(root.classes()).toContain('xf-list--lg')
    expect(root.classes()).not.toContain('is-bordered')
    expect(root.classes()).not.toContain('is-split')
    expect(wrapper.find('.xf-list__item').classes()).toContain('xf-list__item--lg')
  })

  it('renders header slot with custom content', () => {
    const wrapper = mount(XfList, {
      slots: { header: '<strong>自定义头部</strong>' },
    })
    expect(wrapper.find('.xf-list__header')?.find('strong').exists()).toBe(true)
  })
})
