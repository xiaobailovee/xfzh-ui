import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfLink from './Link.vue'

describe('XfLink', () => {
  it('renders slot content', () => {
    const wrapper = mount(XfLink, { slots: { default: '文档' } })
    expect(wrapper.text()).toBe('文档')
  })

  it('applies always-on and hover underline classes', () => {
    const always = mount(XfLink, { props: { underline: true } })
    expect(always.classes()).toContain('is-underline')

    const hover = mount(XfLink, { props: { underline: 'hover' } })
    expect(hover.classes()).toContain('is-underline-hover')

    const none = mount(XfLink, { props: { underline: false } })
    expect(none.classes()).not.toContain('is-underline')
    expect(none.classes()).not.toContain('is-underline-hover')
  })

  it('sets custom color variables', () => {
    const wrapper = mount(XfLink, { props: { color: '#488b67', hoverColor: '#cb5753' } })
    const style = wrapper.attributes('style') ?? ''
    expect(style).toContain('--xf-link-color: #488b67')
    expect(style).toContain('--xf-link-hover-color: #cb5753')
  })

  it('does not keep href when disabled', () => {
    const wrapper = mount(XfLink, { props: { href: 'https://example.com', disabled: true } })
    expect(wrapper.attributes('href')).toBeUndefined()
    expect(wrapper.attributes('aria-disabled')).toBe('true')
  })
})
