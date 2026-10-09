import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfEmpty from './Empty.vue'

describe('XfEmpty', () => {
  it('shows the default description and built-in icon', () => {
    const wrapper = mount(XfEmpty)
    expect(wrapper.text()).toContain('暂无数据')
    expect(wrapper.find('[aria-label="inbox"]').exists()).toBe(true)
  })

  it('shows the given description', () => {
    const wrapper = mount(XfEmpty, { props: { description: '没有更多会话' } })
    expect(wrapper.text()).toContain('没有更多会话')
  })

  it('renders custom icon and extra content from slots', () => {
    const wrapper = mount(XfEmpty, {
      props: { description: '空' },
      slots: {
        icon: '<i data-test="icon">图</i>',
        default: '<button data-test="extra">新建</button>',
      },
    })
    expect(wrapper.find('[data-test="icon"]').exists()).toBe(true)
    expect(wrapper.find('[data-test="extra"]').exists()).toBe(true)
  })

  it('uses the description slot over the prop', () => {
    const wrapper = mount(XfEmpty, { props: { description: '属性' }, slots: { description: '插槽' } })
    expect(wrapper.text()).toContain('插槽')
    expect(wrapper.text()).not.toContain('属性')
  })
})
