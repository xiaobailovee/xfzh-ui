import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfInputTag from './InputTag.vue'
import { concatTags } from './input-tag'

describe('input-tag helpers', () => {
  it('drops blanks and repeats unless allowed', () => {
    expect(concatTags(['溪蓝'], ['札痕', '溪蓝', ' '], {})).toEqual(['溪蓝', '札痕'])
    expect(concatTags(['溪蓝'], ['溪蓝'], { allowRepeat: true })).toEqual(['溪蓝', '溪蓝'])
    expect(concatTags(['a'], ['b', 'c'], { max: 2 })).toEqual(['a', 'b'])
  })
})

describe('XfInputTag', () => {
  it('adds a tag on enter', async () => {
    const wrapper = mount(XfInputTag, { props: { modelValue: [] } })
    const input = wrapper.find('input')
    await input.setValue('杭州')
    await input.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['杭州']])
    expect(wrapper.emitted('add')?.[0]).toEqual(['杭州'])
  })

  it('removes the last tag on backspace', async () => {
    const wrapper = mount(XfInputTag, { props: { modelValue: ['杭州', '余杭'] } })
    await wrapper.find('input').trigger('keydown', { key: 'Backspace' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['杭州']])
  })
})
