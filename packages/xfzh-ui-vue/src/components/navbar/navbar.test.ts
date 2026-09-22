import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfNavbar from './Navbar.vue'

describe('XfNavbar', () => {
  it('renders brand, body and extra', () => {
    const wrapper = mount(XfNavbar, {
      slots: {
        brand: '溪浮札痕',
        default: '导航',
        extra: '操作',
      },
    })
    expect(wrapper.get('.xf-navbar__brand').text()).toBe('溪浮札痕')
    expect(wrapper.get('.xf-navbar__body').text()).toBe('导航')
    expect(wrapper.get('.xf-navbar__extra').text()).toBe('操作')
  })

  it('applies height, ghost, sticky and dark', () => {
    const wrapper = mount(XfNavbar, {
      props: { height: 48, ghost: true, sticky: true, theme: 'dark', bordered: false },
    })
    expect(wrapper.classes()).toContain('is-ghost')
    expect(wrapper.classes()).toContain('is-sticky')
    expect(wrapper.classes()).toContain('is-dark')
    expect(wrapper.classes()).not.toContain('is-bordered')
    expect(wrapper.attributes('style')).toContain('--xf-navbar-height: 48px')
  })

  it('renders as a div by default', () => {
    expect(mount(XfNavbar).element.tagName.toLowerCase()).toBe('div')
  })
})
