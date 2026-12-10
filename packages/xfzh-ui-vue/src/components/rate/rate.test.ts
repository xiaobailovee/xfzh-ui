import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfRate from './Rate.vue'

const mountRate = (props: Record<string, unknown> = {}) => mount(XfRate, { props })
const stars = (wrapper: ReturnType<typeof mountRate>) => wrapper.findAll('.xf-rate__star')

describe('XfRate', () => {
  it('draws the requested number of stars', () => {
    expect(stars(mountRate())).toHaveLength(5)
    expect(stars(mountRate({ count: 3 }))).toHaveLength(3)
  })

  it('fills the stars up to the value', async () => {
    const wrapper = mountRate({ modelValue: 3 })
    const fills = wrapper.findAll('.xf-rate__fill')
    expect(fills).toHaveLength(5)
    expect(fills[2].attributes('style')).toContain('width: 100%')
    expect(fills[3].attributes('style')).toContain('width: 0%')
  })

  it('fills a half star when allowHalf is on', () => {
    const wrapper = mountRate({ modelValue: 2.5, allowHalf: true })
    expect(wrapper.findAll('.xf-rate__fill')[2].attributes('style')).toContain('width: 50%')
  })

  it('picks a value on click', async () => {
    const wrapper = mountRate()
    await stars(wrapper)[3].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([4])
    expect(wrapper.emitted('change')?.[0]).toEqual([4])
  })

  it('clears back to zero on a repeated click', async () => {
    const wrapper = mountRate({ modelValue: 3 })
    await stars(wrapper)[2].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([0])
  })

  it('keeps the value when allowClear is off', async () => {
    const wrapper = mountRate({ modelValue: 3, allowClear: false })
    await stars(wrapper)[2].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([3])
  })

  it('never commits while disabled', async () => {
    const wrapper = mountRate({ modelValue: 2, disabled: true })
    await stars(wrapper)[4].trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    expect(wrapper.attributes('aria-disabled')).toBe('true')
  })

  it('steps with the arrow keys and stops at the ends', async () => {
    const wrapper = mountRate({ modelValue: 2 })
    await wrapper.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([3])
    await wrapper.trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([1])

    const maxed = mountRate({ modelValue: 5 })
    await maxed.trigger('keydown', { key: 'ArrowRight' })
    expect(maxed.emitted('update:modelValue')?.[0]).toEqual([5])

    const bottom = mountRate({ modelValue: 0 })
    await bottom.trigger('keydown', { key: 'ArrowLeft' })
    expect(bottom.emitted('update:modelValue')?.[0]).toEqual([0])
  })

  it('steps by a half when allowHalf is on', async () => {
    const wrapper = mountRate({ modelValue: 2, allowHalf: true })
    await wrapper.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([2.5])
  })

  it('shows the matching text', () => {
    const wrapper = mountRate({ modelValue: 4, showText: true })
    expect(wrapper.get('.xf-rate__text').text()).toBe('满意')
  })

  it('prefers custom texts', () => {
    const wrapper = mountRate({ modelValue: 1, showText: true, texts: ['差', '较差', '中', '好', '很好'] })
    expect(wrapper.get('.xf-rate__text').text()).toBe('差')
  })

  it('hides the text by default', () => {
    expect(mountRate({ modelValue: 3 }).find('.xf-rate__text').exists()).toBe(false)
  })

  it('exposes the slider role and value bounds', () => {
    const wrapper = mountRate({ modelValue: 3, count: 5 })
    expect(wrapper.attributes('role')).toBe('slider')
    expect(wrapper.attributes('aria-valuenow')).toBe('3')
    expect(wrapper.attributes('aria-valuemin')).toBe('0')
    expect(wrapper.attributes('aria-valuemax')).toBe('5')
  })

  it('labels each star', () => {
    expect(stars(mountRate())[0].attributes('aria-label')).toBe('1 星')
  })
})
