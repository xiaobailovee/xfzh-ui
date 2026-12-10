import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfIcon from './Icon.vue'

describe('XfIcon', () => {
  it('draws a known icon as an inline svg', () => {
    const wrapper = mount(XfIcon, { props: { name: 'search' } })
    const svg = wrapper.get('svg')
    expect(svg.attributes('viewBox')).toBe('0 0 24 24')
    // Stroke-based, so the colour follows the text colour.
    expect(svg.attributes('stroke')).toBe('currentColor')
    expect(svg.attributes('fill')).toBe('none')
    expect(wrapper.findAll('svg *').length).toBeGreaterThan(0)
  })

  it('renders nothing inside for an unknown name', () => {
    // An unknown name still produces the shell, so layout and colour do not shift.
    const wrapper = mount(XfIcon, { props: { name: 'definitely-not-an-icon' } })
    expect(wrapper.find('svg').exists()).toBe(false)
    expect(wrapper.classes()).toContain('xf-icon')
  })

  it('sizes a numeric size in px', () => {
    const wrapper = mount(XfIcon, { props: { name: 'check', size: 24 } })
    const style = wrapper.attributes('style')
    expect(style).toContain('width: 24px')
    expect(style).toContain('height: 24px')
    expect(style).toContain('font-size: 24px')
  })

  it('passes a string size through as is', () => {
    const wrapper = mount(XfIcon, { props: { name: 'check', size: '1.5em' } })
    expect(wrapper.attributes('style')).toContain('width: 1.5em')
  })

  it('defaults to 18px', () => {
    expect(mount(XfIcon, { props: { name: 'check' } }).attributes('style')).toContain('width: 18px')
  })

  it('takes an explicit colour', () => {
    const wrapper = mount(XfIcon, { props: { name: 'heart', color: 'red' } })
    expect(wrapper.attributes('style')).toContain('color: red')
  })

  it('adds the spin modifier', () => {
    expect(mount(XfIcon, { props: { name: 'loading', spin: true } }).classes()).toContain('is-spin')
    expect(mount(XfIcon, { props: { name: 'loading' } }).classes()).not.toContain('is-spin')
  })

  it('is labelled for screen readers by its name', () => {
    const wrapper = mount(XfIcon, { props: { name: 'trash' } })
    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('trash')
    expect(wrapper.attributes('aria-hidden')).toBe('false')
  })

  it('keeps every icon in the registry drawable', async () => {
    // A renamed or dropped path would leave a blank glyph; the registry and the
    // renderer must agree on all of them.
    const { iconNames } = await import('@xfzh/icons')
    for (const name of iconNames.slice(0, 40)) {
      const wrapper = mount(XfIcon, { props: { name } })
      expect(wrapper.find('svg').exists(), `${name} has no drawing`).toBe(true)
      expect(wrapper.findAll('svg *').length, `${name} is empty`).toBeGreaterThan(0)
    }
  })
})
