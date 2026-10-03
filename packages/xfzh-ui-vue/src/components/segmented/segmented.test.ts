import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfSegmented from './Segmented.vue'
import { normalizeOption } from './segmented'

describe('segmented helpers', () => {
  it('normalizes primitive and object options', () => {
    expect(normalizeOption('日')).toEqual({ value: '日', label: '日' })
    expect(normalizeOption({ value: 'week', label: '周', disabled: true })).toMatchObject({
      value: 'week',
      label: '周',
      disabled: true,
    })
  })
})

describe('XfSegmented', () => {
  it('renders options and marks the active item', () => {
    const wrapper = mount(XfSegmented, {
      props: { modelValue: '日', options: ['日', '周', '月'] },
    })
    const items = wrapper.findAll('.xf-segmented__item')
    expect(items).toHaveLength(3)
    expect(items[0].classes()).toContain('is-active')
    expect(items[0].attributes('aria-checked')).toBe('true')
  })

  it('emits change when selecting another item', async () => {
    const wrapper = mount(XfSegmented, {
      props: { modelValue: '日', options: ['日', '周', '月'] },
    })
    await wrapper.findAll('.xf-segmented__item')[1].trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['周'])
    expect(wrapper.emitted('change')?.[0]).toEqual(['周'])
  })

  it('does not select a disabled item', async () => {
    const wrapper = mount(XfSegmented, {
      props: {
        modelValue: '日',
        options: ['日', { value: '周', disabled: true }, '月'],
      },
    })
    await wrapper.findAll('.xf-segmented__item')[1].trigger('click')
    expect(wrapper.emitted('change')).toBeUndefined()
  })
})
