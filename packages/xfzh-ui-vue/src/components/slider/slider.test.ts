import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfSlider from './Slider.vue'

describe('XfSlider', () => {
  it('renders a slider thumb', () => {
    const wrapper = mount(XfSlider, { props: { modelValue: 20 } })
    const thumb = wrapper.get('[role="slider"]')
    expect(thumb.attributes('aria-valuenow')).toBe('20')
    expect(thumb.attributes('aria-valuemin')).toBe('0')
    expect(thumb.attributes('aria-valuemax')).toBe('100')
  })

  it('moves with keyboard and emits change', async () => {
    const wrapper = mount(XfSlider, { props: { modelValue: 10, step: 5 } })
    await wrapper.get('[role="slider"]').trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([15])
    expect(wrapper.emitted('change')?.[0]).toEqual([15])
  })

  it('does not move when disabled', async () => {
    const wrapper = mount(XfSlider, { props: { modelValue: 10, disabled: true } })
    await wrapper.get('[role="slider"]').trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('renders two thumbs in range mode', () => {
    const wrapper = mount(XfSlider, { props: { range: true, modelValue: [20, 60] } })
    const thumbs = wrapper.findAll('[role="slider"]')
    expect(thumbs).toHaveLength(2)
    expect(thumbs[0].attributes('aria-valuenow')).toBe('20')
    expect(thumbs[1].attributes('aria-valuenow')).toBe('60')
  })
})
