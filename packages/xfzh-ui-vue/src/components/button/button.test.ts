import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfButton from './Button.vue'

describe('XfButton', () => {
  it('renders slot content', () => {
    const wrapper = mount(XfButton, { slots: { default: '保存' } })
    expect(wrapper.text()).toBe('保存')
  })

  it('applies primary modifier class', () => {
    const wrapper = mount(XfButton, { props: { type: 'primary' } })
    expect(wrapper.classes()).toContain('xf-button--primary')
  })

  it('does not emit click when disabled', async () => {
    const wrapper = mount(XfButton, { props: { disabled: true } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeFalsy()
  })

  it('emits click when enabled', async () => {
    const wrapper = mount(XfButton)
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })

  it('keeps dashed class with semantic types', () => {
    const wrapper = mount(XfButton, {
      props: { type: 'primary', dashed: true },
      slots: { default: '主要按钮' },
    })
    expect(wrapper.classes()).toContain('is-dashed')
    expect(wrapper.classes()).toContain('xf-button--primary')
    expect(wrapper.text()).toBe('主要按钮')
  })

  it('hides label visually when circle has icon and text', () => {
    const wrapper = mount(XfButton, {
      props: { circle: true, icon: 'plus' },
      slots: { default: '新增' },
    })
    expect(wrapper.find('.xf-button__text').classes()).toContain('is-hidden')
    expect(wrapper.text()).toBe('新增')
  })
})
