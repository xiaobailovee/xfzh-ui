import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfPageHeader from './PageHeader.vue'

describe('XfPageHeader', () => {
  it('renders title, subtitle, tag and breadcrumbs', () => {
    const wrapper = mount(XfPageHeader, {
      props: {
        title: '服务列表',
        subtitle: '查看并管理当前主机上的服务',
        tag: '运行中',
        tagType: 'success',
        breadcrumbs: [{ label: '首页', to: '/home' }, { label: '服务' }],
      },
    })
    expect(wrapper.find('.xf-page-header__title').text()).toBe('服务列表')
    expect(wrapper.find('.xf-page-header__subtitle').text()).toContain('管理当前主机')
    expect(wrapper.find('.xf-page-header__tag--success').text()).toBe('运行中')
    expect(wrapper.findAll('.xf-page-header__crumb').length).toBe(2)
  })

  it('emits back and crumb-click', async () => {
    const wrapper = mount(XfPageHeader, {
      props: { title: '详情', back: true, breadcrumbs: [{ label: '首页', to: '/' }, { label: '详情' }] },
    })
    await wrapper.find('.xf-page-header__back').trigger('click')
    expect(wrapper.emitted('back')).toBeTruthy()
    await wrapper.find('.xf-page-header__crumb').trigger('click')
    expect(wrapper.emitted('crumb-click')?.[0]?.[0]).toEqual({ label: '首页', to: '/' })
  })

  it('renders slots for extra, tabs and icon', () => {
    const wrapper = mount(XfPageHeader, {
      props: { title: '塔页' },
      slots: {
        icon: '<span class="custom-icon">★</span>',
        extra: '<button class="extra-btn">新建</button>',
        tabs: '<div class="custom-tabs">标签</div>',
        footer: '',
      },
    })
    expect(wrapper.find('.custom-icon').exists()).toBe(true)
    expect(wrapper.find('.extra-btn').exists()).toBe(true)
    expect(wrapper.find('.custom-tabs').exists()).toBe(true)
  })

  it('respects size and bordered flags', () => {
    const sm = mount(XfPageHeader, { props: { title: '小', size: 'sm', bordered: false } })
    expect(sm.classes()).toContain('xf-page-header--sm')
    expect(sm.classes()).not.toContain('is-bordered')
  })
})
