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
})
