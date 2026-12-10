import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfAlert from './Alert.vue'

describe('XfAlert', () => {
  it('renders the default slot content', () => {
    const wrapper = mount(XfAlert, { slots: { default: '保存成功' } })
    expect(wrapper.get('.xf-alert__content').text()).toBe('保存成功')
    expect(wrapper.find('.xf-alert__title').exists()).toBe(false)
  })

  it('renders a title prop above the content', () => {
    const wrapper = mount(XfAlert, { props: { title: '提示' }, slots: { default: '内容' } })
    expect(wrapper.get('.xf-alert__title').text()).toBe('提示')
    expect(wrapper.get('.xf-alert__content').text()).toBe('内容')
  })

  it('prefers the title slot over the prop', () => {
    const wrapper = mount(XfAlert, { props: { title: '提示' }, slots: { title: '<b>自定义</b>' } })
    expect(wrapper.get('.xf-alert__title').text()).toBe('自定义')
  })

  it('applies the type modifier and a matching icon', () => {
    const cases = [
      ['info', 'xf-alert--info', 'info'],
      ['success', 'xf-alert--success', 'success'],
      ['warning', 'xf-alert--warning', 'warning'],
      ['danger', 'xf-alert--danger', 'error'],
    ] as const
    for (const [type, className, icon] of cases) {
      const wrapper = mount(XfAlert, { props: { type } })
      expect(wrapper.classes()).toContain(className)
      expect(wrapper.get('.xf-alert__icon').attributes('aria-label')).toBe(icon)
    }
  })

  it('is a banner when asked', () => {
    expect(mount(XfAlert, { props: { banner: true } }).classes()).toContain('is-banner')
  })

  it('hides the close button unless closable', () => {
    expect(mount(XfAlert).find('.xf-alert__close').exists()).toBe(false)
  })

  it('closes itself and reports the event', async () => {
    const wrapper = mount(XfAlert, { props: { closable: true }, slots: { default: '可关闭' } })
    await wrapper.get('.xf-alert__close').trigger('click')
    expect(wrapper.emitted('close')).toHaveLength(1)
    expect(wrapper.find('.xf-alert').exists()).toBe(false)
  })

  it('labels the close button and exposes role=alert', () => {
    const wrapper = mount(XfAlert, { props: { closable: true } })
    expect(wrapper.get('.xf-alert').attributes('role')).toBe('alert')
    expect(wrapper.get('.xf-alert__close').attributes('aria-label')).toBe('关闭')
  })

  it('renders nothing more than the icon when empty', () => {
    const wrapper = mount(XfAlert)
    expect(wrapper.find('.xf-alert__content').exists()).toBe(false)
    expect(wrapper.find('.xf-alert__icon').exists()).toBe(true)
  })
})
