import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfDivider from './Divider.vue'

describe('XfDivider', () => {
  it('is a horizontal separator by default', () => {
    const wrapper = mount(XfDivider)
    expect(wrapper.classes()).toContain('xf-divider')
    expect(wrapper.classes()).toContain('xf-divider--horizontal')
    expect(wrapper.attributes('role')).toBe('separator')
  })

  it('takes the vertical direction', () => {
    const wrapper = mount(XfDivider, { props: { direction: 'vertical' } })
    expect(wrapper.classes()).toContain('xf-divider--vertical')
  })

  it('marks dashed lines', () => {
    expect(mount(XfDivider, { props: { dashed: true } }).classes()).toContain('is-dashed')
  })

  it('wraps slot text as the label', () => {
    const wrapper = mount(XfDivider, { slots: { default: '更多' } })
    expect(wrapper.get('.xf-divider__text').text()).toBe('更多')
    expect(wrapper.classes()).toContain('is-with-text')
  })

  it('places the label at the chosen side', () => {
    expect(mount(XfDivider, { slots: { default: '标题' }, props: { contentPosition: 'left' } }).classes())
      .toContain('xf-divider--left')
    expect(mount(XfDivider, { slots: { default: '标题' }, props: { contentPosition: 'right' } }).classes())
      .toContain('xf-divider--right')
  })

  it('ignores slot text on a vertical divider', () => {
    // A vertical line has no room for a label, so the text is dropped rather than stacked.
    const wrapper = mount(XfDivider, { props: { direction: 'vertical' }, slots: { default: '文字' } })
    expect(wrapper.find('.xf-divider__text').exists()).toBe(false)
    expect(wrapper.classes()).not.toContain('is-with-text')
  })

  it('renders no label element when there is no content', () => {
    expect(mount(XfDivider).find('.xf-divider__text').exists()).toBe(false)
  })
})
