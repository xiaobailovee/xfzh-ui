import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfTag from './Tag.vue'

describe('XfTag', () => {
  it('applies the type modifier', () => {
    const wrapper = mount(XfTag, { props: { type: 'danger' }, slots: { default: '危险' } })
    expect(wrapper.classes()).toContain('xf-tag--danger')
    expect(wrapper.text()).toBe('危险')
  })

  it('applies size, plain and round classes', () => {
    const wrapper = mount(XfTag, { props: { size: 'sm', plain: true, round: true }, slots: { default: '标' } })
    expect(wrapper.classes()).toContain('xf-tag--sm')
    expect(wrapper.classes()).toContain('is-plain')
    expect(wrapper.classes()).toContain('is-round')
  })

  it('hides itself and emits close', async () => {
    const wrapper = mount(XfTag, { props: { closable: true }, slots: { default: '可关' } })
    await wrapper.get('[aria-label="关闭"]').trigger('click')
    expect(wrapper.emitted('close')).toHaveLength(1)
    expect(wrapper.find('.xf-tag').exists()).toBe(false)
  })

  it('does not show a close button without closable', () => {
    const wrapper = mount(XfTag, { slots: { default: '标' } })
    expect(wrapper.find('[aria-label="关闭"]').exists()).toBe(false)
  })

  it('emits click on the tag body', async () => {
    const wrapper = mount(XfTag, { slots: { default: '标' } })
    await wrapper.get('.xf-tag').trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
})
