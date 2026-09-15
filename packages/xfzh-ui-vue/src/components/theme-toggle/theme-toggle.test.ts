import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfThemeToggle from './ThemeToggle.vue'

describe('XfThemeToggle', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('data-theme')
  })

  it('renders a theme button with the moon icon in light mode', () => {
    document.documentElement.setAttribute('data-theme', 'light')
    const wrapper = mount(XfThemeToggle)
    expect(wrapper.get('button').attributes('aria-label')).toBe('切换暗色')
    expect(wrapper.get('button').classes()).toContain('xf-theme-toggle')
  })

  it('toggles document theme and emits the next value', async () => {
    document.documentElement.setAttribute('data-theme', 'light')
    const wrapper = mount(XfThemeToggle, { props: { transition: 'none' } })
    await wrapper.get('button').trigger('click')
    await nextTick()
    await nextTick()
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['dark'])
    expect(wrapper.emitted('change')?.[0]).toEqual(['dark'])
  })

  it('does not toggle when disabled', async () => {
    document.documentElement.setAttribute('data-theme', 'light')
    const wrapper = mount(XfThemeToggle, { props: { disabled: true, transition: 'none' } })
    await wrapper.get('button').trigger('click')
    expect(document.documentElement.getAttribute('data-theme')).toBe('light')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })
})
