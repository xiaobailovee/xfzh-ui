import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfCard from './Card.vue'

describe('XfCard', () => {
  it('renders the header and body', () => {
    const wrapper = mount(XfCard, { props: { header: '标题' }, slots: { default: '内容' } })
    expect(wrapper.get('.xf-card__header').text()).toBe('标题')
    expect(wrapper.get('.xf-card__body').text()).toBe('内容')
    expect(wrapper.find('.xf-card__footer').exists()).toBe(false)
  })

  it('prefers the header slot over the prop', () => {
    const wrapper = mount(XfCard, { props: { header: '标题' }, slots: { header: '<b>自定义</b>', default: '内容' } })
    expect(wrapper.get('.xf-card__header').text()).toBe('自定义')
  })

  it('renders the footer slot', () => {
    const wrapper = mount(XfCard, { slots: { default: '内容', footer: '页脚' } })
    expect(wrapper.get('.xf-card__footer').text()).toBe('页脚')
  })

  it('toggles shadow and border classes', () => {
    const wrapper = mount(XfCard, { props: { shadow: 'hover', bordered: false }, slots: { default: '内容' } })
    expect(wrapper.classes()).toContain('is-shadow-hover')
    expect(wrapper.classes()).not.toContain('is-bordered')
  })

  it('applies body style', () => {
    const wrapper = mount(XfCard, { props: { bodyStyle: { padding: '8px' } }, slots: { default: '内容' } })
    expect(wrapper.get('.xf-card__body').attributes('style')).toContain('padding: 8px')
  })
})
