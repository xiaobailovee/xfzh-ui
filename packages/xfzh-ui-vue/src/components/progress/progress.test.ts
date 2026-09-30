import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfProgress from './Progress.vue'

describe('XfProgress', () => {
  it('renders a line progress with text by default', () => {
    const wrapper = mount(XfProgress, { props: { percentage: 40 } })
    expect(wrapper.find<HTMLElement>('.xf-progress__fill')?.element.style.width).toBe('40%')
    expect(wrapper.find('.xf-progress__label')?.text()).toBe('40%')
    expect(wrapper.find<HTMLElement>('.xf-progress__rail')?.element.style.height).toBe('8px')
    expect(wrapper.attributes('aria-valuenow')).toBe('40')
  })

  it('clamps percentage into 0-100', () => {
    const wrapper = mount(XfProgress, { props: { percentage: 140 } })
    expect(wrapper.find<HTMLElement>('.xf-progress__fill')?.element.style.width).toBe('100%')
    expect(wrapper.classes()).toContain('xf-progress--success')

    const empty = mount(XfProgress, { props: { percentage: -5 } })
    expect(empty.find<HTMLElement>('.xf-progress__fill')?.element.style.width).toBe('0%')
  })

  it('applies explicit status and custom color', () => {
    const wrapper = mount(XfProgress, { props: { percentage: 60, status: 'danger' } })
    expect(wrapper.classes()).toContain('xf-progress--danger')

    const colored = mount(XfProgress, { props: { percentage: 60, color: '#123456' } })
    expect(colored.find<HTMLElement>('.xf-progress__fill')?.element.style.background).toBe('rgb(18, 52, 86)')
  })

  it('supports custom format and hidden text', () => {
    const wrapper = mount(XfProgress, {
      props: { percentage: 30, format: (p: number) => `${p} 步` },
    })
    expect(wrapper.text()).toContain('30 步')

    const plain = mount(XfProgress, { props: { percentage: 30, showText: false } })
    expect(plain.find('.xf-progress__label').exists()).toBe(false)
  })

  it('renders circle progress with dash offset', () => {
    const wrapper = mount(XfProgress, { props: { percentage: 25, type: 'circle', width: 100, strokeWidth: 10 } })
    const ring = wrapper.find<HTMLElement>('.xf-progress__ring')
    expect(ring?.element.style.width).toBe('100px')
    const stroke = wrapper.find<HTMLElement>('.xf-progress__stroke')
    const dasharray = Number.parseFloat(stroke?.element.style.strokeDasharray ?? '0')
    expect(stroke?.element.style.strokeDashoffset).toBe(`${dasharray * 0.75}`)
    expect(wrapper.find('.xf-progress__text')?.text()).toBe('25%')
  })

  it('runs indeterminate line animation without label', () => {
    const wrapper = mount(XfProgress, { props: { percentage: 0, indeterminate: true } })
    expect(wrapper.classes()).toContain('is-indeterminate')
    expect(wrapper.find('.xf-progress__label').exists()).toBe(false)
  })
})
