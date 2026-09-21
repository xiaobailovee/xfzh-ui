import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfSwitch from './Switch.vue'

describe('XfSwitch', () => {
  it('renders as a switch', () => {
    const wrapper = mount(XfSwitch)
    expect(wrapper.attributes('role')).toBe('switch')
    expect(wrapper.attributes('aria-checked')).toBe('false')
  })

  it('toggles and emits on click', async () => {
    const wrapper = mount(XfSwitch, { props: { modelValue: false } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true])
    expect(wrapper.emitted('change')?.[0]).toEqual([true])
  })

  it('does not toggle when disabled', async () => {
    const wrapper = mount(XfSwitch, { props: { disabled: true, modelValue: false } })
    await wrapper.trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('applies size and checked classes', () => {
    const wrapper = mount(XfSwitch, { props: { size: 'lg', modelValue: true } })
    expect(wrapper.classes()).toContain('xf-switch--lg')
    expect(wrapper.classes()).toContain('is-checked')
  })
})
