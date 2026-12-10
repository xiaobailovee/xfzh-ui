import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { h } from 'vue'
import XfCheckbox from './Checkbox.vue'
import XfCheckboxGroup from './CheckboxGroup.vue'

const mountBox = (props: Record<string, unknown> = {}, slots = {}) =>
  mount(XfCheckbox, { props, slots })
const native = (wrapper: ReturnType<typeof mountBox>) =>
  wrapper.get('.xf-checkbox__native').element as HTMLInputElement

describe('XfCheckbox', () => {
  it('renders a label through the prop or the slot', () => {
    expect(mountBox({ label: '同意' }).get('.xf-checkbox__label').text()).toBe('同意')
    expect(mountBox({}, { default: '自定义' }).get('.xf-checkbox__label').text()).toBe('自定义')
  })

  it('shows the tick icon when checked', async () => {
    const wrapper = mountBox({ modelValue: true })
    expect(native(wrapper).checked).toBe(true)
    expect(wrapper.find('.xf-checkbox__box .xf-icon').attributes('aria-label')).toBe('check')

    await wrapper.setProps({ modelValue: false })
    expect(wrapper.find('.xf-checkbox__box .xf-icon').exists()).toBe(false)
  })

  it('emits the flipped value on change', async () => {
    const wrapper = mountBox({ modelValue: false })
    await wrapper.get('.xf-checkbox__native').trigger('change')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([true])
    expect(wrapper.emitted('change')?.[0]).toEqual([true])
  })

  it('shows a dash for the indeterminate state', () => {
    const wrapper = mountBox({ modelValue: false, indeterminate: true })
    expect(wrapper.get('.xf-checkbox__native').attributes('aria-checked')).toBe('mixed')
    expect(wrapper.find('.xf-checkbox__box .xf-icon').attributes('aria-label')).toBe('minus')
  })

  it('reports aria-checked as a boolean when settled', () => {
    expect(mountBox({ modelValue: true }).get('.xf-checkbox__native').attributes('aria-checked')).toBe('true')
    expect(mountBox({ modelValue: false }).get('.xf-checkbox__native').attributes('aria-checked')).toBe('false')
  })

  it('does nothing when disabled', async () => {
    const wrapper = mountBox({ modelValue: false, disabled: true })
    await wrapper.get('.xf-checkbox__native').trigger('change')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    expect(native(wrapper).disabled).toBe(true)
  })

  it('marks the size', () => {
    expect(mountBox({ size: 'large' }).classes()).toContain('xf-checkbox--large')
  })

  it('takes the boxed style from its group', () => {
    // optionType is a group-level decision, so a lone checkbox ignores it.
    const wrapper = mount(XfCheckboxGroup, {
      props: { optionType: 'button', options: [{ label: 'A', value: 'a' }] },
    })
    expect(wrapper.get('.xf-checkbox').classes()).toContain('xf-checkbox--button')
  })
})

describe('XfCheckboxGroup', () => {
  it('renders the labels and checks the ones in the model value', () => {
    const wrapper = mount(XfCheckboxGroup, {
      props: {
        modelValue: ['b'],
        options: [
          { label: '苹果', value: 'a' },
          { label: '香蕉', value: 'b' },
        ],
      },
    })
    const natives = wrapper.findAll('.xf-checkbox__native').map((node) => (node.element as HTMLInputElement).checked)
    expect(natives).toEqual([false, true])
  })

  it('adds and removes values through the children', async () => {
    // The group talks to its checkboxes through provide/inject, so the child must be
    // mounted as a real child component.
    const Host = {
      components: { XfCheckboxGroup, XfCheckbox },
      props: { modelValue: { type: Array, default: () => [] } },
      emits: ['update:modelValue'],
      render() {
        return h(XfCheckboxGroup, {
          modelValue: this.modelValue,
          'onUpdate:modelValue': (next: string[]) => this.$emit('update:modelValue', next),
        }, () => [
          h(XfCheckbox, { value: 'a' }, () => '苹果'),
          h(XfCheckbox, { value: 'b' }, () => '香蕉'),
        ])
      },
    }
    const wrapper = mount(Host, { props: { modelValue: ['a'] } })
    await wrapper.findAll('.xf-checkbox__native')[1].trigger('change')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['a', 'b']])

    await wrapper.setProps({ modelValue: ['a', 'b'] })
    await wrapper.findAll('.xf-checkbox__native')[0].trigger('change')
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([['b']])
  })

  it('is a group for screen readers', () => {
    expect(mount(XfCheckboxGroup).attributes('role')).toBe('group')
  })

  it('applies the direction modifier', () => {
    expect(mount(XfCheckboxGroup, { props: { direction: 'vertical' } }).classes()).toContain('xf-checkbox-group--vertical')
  })

  it('disables every child when the group is disabled', () => {
    const wrapper = mount(XfCheckboxGroup, {
      props: {
        disabled: true,
        options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
      },
    })
    const natives = wrapper.findAll('.xf-checkbox__native').map((node) => (node.element as HTMLInputElement).disabled)
    expect(natives).toEqual([true, true])
  })

  it('disables one option on its own', () => {
    const wrapper = mount(XfCheckboxGroup, {
      props: { options: [{ label: 'A', value: 'a', disabled: true }, { label: 'B', value: 'b' }] },
    })
    const natives = wrapper.findAll('.xf-checkbox__native').map((node) => (node.element as HTMLInputElement).disabled)
    expect(natives).toEqual([true, false])
  })
})
