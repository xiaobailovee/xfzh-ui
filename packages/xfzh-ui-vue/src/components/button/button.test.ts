import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XButton from './Button.vue'

describe('XButton', () => {
  it('renders slot content', () => {
    const wrapper = mount(XButton, { slots: { default: '保存' } })
    expect(wrapper.text()).toBe('保存')
  })

  it('applies primary modifier class', () => {
    const wrapper = mount(XButton, { props: { type: 'primary' } })
    expect(wrapper.classes()).toContain('x-button--primary')
  })

  it('does not emit click when disabled', async () => {
    const wrapper = mount(XButton, { props: { disabled: true } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toBeFalsy()
  })

  it('emits click when enabled', async () => {
    const wrapper = mount(XButton)
    await wrapper.trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})
