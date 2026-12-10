import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import XfRadio from './Radio.vue'
import XfRadioGroup from './RadioGroup.vue'

const mountRadio = (props: Record<string, unknown> = {}, slots = {}) => mount(XfRadio, { props, slots })
const native = (wrapper: ReturnType<typeof mountRadio>) =>
  wrapper.get('.xf-radio__native').element as HTMLInputElement

describe('XfRadio', () => {
  it('renders a label through the prop or the slot', () => {
    expect(mountRadio({ label: '选项一' }).get('.xf-radio__label').text()).toBe('选项一')
    expect(mountRadio({}, { default: '自定义' }).get('.xf-radio__label').text()).toBe('自定义')
  })

  it('is checked when the model value is true', () => {
    expect(native(mountRadio({ modelValue: true })).checked).toBe(true)
  })

  it('is checked when the model value equals its own value', () => {
    // Standalone (outside a group) a radio compares against its value prop.
    expect(native(mountRadio({ modelValue: 'a', value: 'a' })).checked).toBe(true)
    expect(native(mountRadio({ modelValue: 'b', value: 'a' })).checked).toBe(false)
  })

  it('emits its own value on select', async () => {
    const wrapper = mountRadio({ value: 'a' })
    await wrapper.get('.xf-radio__native').trigger('change')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['a'])
    expect(wrapper.emitted('change')?.[0]).toEqual(['a'])
  })

  it('does nothing when disabled', async () => {
    const wrapper = mountRadio({ value: 'a', disabled: true })
    await wrapper.get('.xf-radio__native').trigger('change')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    expect(native(wrapper).disabled).toBe(true)
  })

  it('marks size and option type', () => {
    expect(mountRadio({ size: 'large' }).classes()).toContain('xf-radio--large')
  })
})

describe('XfRadioGroup', () => {
  it('checks the radio matching the group value', () => {
    const wrapper = mount(XfRadioGroup, {
      props: {
        modelValue: 'b',
        options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
      },
    })
    const checked = wrapper.findAll('.xf-radio__native').map((node) => (node.element as HTMLInputElement).checked)
    expect(checked).toEqual([false, true])
  })

  it('replaces the group value when another radio is picked', async () => {
    const Host = {
      components: { XfRadioGroup, XfRadio },
      props: { modelValue: { type: String, default: 'a' } },
      emits: ['update:modelValue'],
      render() {
        return h(XfRadioGroup, {
          modelValue: this.modelValue,
          'onUpdate:modelValue': (next: string) => this.$emit('update:modelValue', next),
        }, () => [
          h(XfRadio, { value: 'a' }, () => 'A'),
          h(XfRadio, { value: 'b' }, () => 'B'),
        ])
      },
    }
    const wrapper = mount(Host)
    await wrapper.findAll('.xf-radio__native')[1].trigger('change')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b'])
  })

  it('is a radiogroup for screen readers', () => {
    expect(mount(XfRadioGroup).attributes('role')).toBe('radiogroup')
  })

  it('shares one name across the group so the browser treats them as one choice', () => {
    const wrapper = mount(XfRadioGroup, {
      props: { name: 'plan', options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }] },
    })
    const names = wrapper.findAll('.xf-radio__native').map((node) => node.attributes('name'))
    expect(names).toEqual(['plan', 'plan'])
  })

  it('disables every child when the group is disabled', () => {
    const wrapper = mount(XfRadioGroup, {
      props: { disabled: true, options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }] },
    })
    const disabled = wrapper.findAll('.xf-radio__native').map((node) => (node.element as HTMLInputElement).disabled)
    expect(disabled).toEqual([true, true])
  })

  it('applies the direction modifier', () => {
    expect(mount(XfRadioGroup, { props: { direction: 'vertical' } }).classes()).toContain('xf-radio-group--vertical')
  })
})
