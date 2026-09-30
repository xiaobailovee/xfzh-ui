import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfResult from './Result.vue'

describe('XfResult', () => {
  it('renders default info result with default title', () => {
    const wrapper = mount(XfResult)
    expect(wrapper.classes()).toContain('xf-result--info')
    expect(wrapper.find('.xf-result__title')?.text()).toBe('暂无结果')
    expect(wrapper.find('.xf-result__description').exists()).toBe(false)
  })

  it('applies status defaults for each kind', () => {
    const success = mount(XfResult, { props: { status: 'success' } })
    expect(success.find('.xf-result__title')?.text()).toBe('操作成功')
    expect(success.find('.xf-result__icon .xf-icon').exists()).toBe(true)

    const danger = mount(XfResult, { props: { status: 'danger' } })
    expect(danger.classes()).toContain('xf-result--danger')
    expect(danger.find('.xf-result__title')?.text()).toBe('操作失败')
  })

  it('renders custom title, description and extra actions', () => {
    const wrapper = mount(XfResult, {
      props: { status: 'success', title: '已发布', description: '草稿已同步到线上' },
      slots: { default: '<button class="extra-btn">返回首页</button>' },
    })
    expect(wrapper.find('.xf-result__title')?.text()).toBe('已发布')
    expect(wrapper.find('.xf-result__description')?.text()).toContain('草稿已同步到线上')
    expect(wrapper.find('.extra-btn').exists()).toBe(true)
  })

  it('supports icon and title slots', () => {
    const wrapper = mount(XfResult, {
      slots: {
        icon: '<span class="custom-icon">★</span>',
        title: '<em>自定义标题</em>',
      },
    })
    expect(wrapper.find('.custom-icon').exists()).toBe(true)
    expect(wrapper.find('.xf-result__title em').exists()).toBe(true)
  })
})
