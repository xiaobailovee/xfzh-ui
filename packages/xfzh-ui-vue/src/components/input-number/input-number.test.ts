import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import XfInputNumber from './InputNumber.vue'

// Pressing a step button starts a hold timer that outlives the assertion and would
// fire against a torn-down jsdom. Track the wrappers so each test unmounts them.
const mounted: ReturnType<typeof mount>[] = []

const mountNumber = (props: Record<string, unknown> = {}) => {
  const wrapper = mount(XfInputNumber, { props })
  mounted.push(wrapper)
  return wrapper
}

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount())
})

const inner = (wrapper: ReturnType<typeof mountNumber>) =>
  wrapper.get('.xf-input-number__inner').element as HTMLInputElement
const steps = (wrapper: ReturnType<typeof mountNumber>) =>
  wrapper.findAll('.xf-input-number__step')

describe('XfInputNumber', () => {
  it('renders the value and the placeholder', () => {
    const wrapper = mountNumber({ modelValue: 12 })
    expect(inner(wrapper).value).toBe('12')
    expect(mountNumber().get('.xf-input-number__inner').attributes('placeholder')).toBe('请输入')
  })

  it('renders nothing for an empty value', () => {
    expect(inner(mountNumber({ modelValue: null })).value).toBe('')
  })

  it('steps up and down with the buttons', async () => {
    const wrapper = mountNumber({ modelValue: 5 })
    await steps(wrapper)[1].trigger('mousedown')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([6])
    await steps(wrapper)[0].trigger('mousedown')
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([4])
  })

  it('honours a custom step and rounds to its precision', async () => {
    const wrapper = mountNumber({ modelValue: 1, step: 0.1 })
    await steps(wrapper)[1].trigger('mousedown')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([1.1])
  })

  it('pads to the given precision, and steps land on it', async () => {
    // precision controls the display and the rounding of a stepped value, not a
    // re-rounding of whatever the model already holds.
    const wrapper = mountNumber({ modelValue: 1.005, precision: 2 })
    expect(inner(wrapper).value).toBe('1.00')
    await steps(wrapper)[1].trigger('mousedown')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([2.01])
  })

  it('keeps values inside min and max', async () => {
    const wrapper = mountNumber({ modelValue: 10, min: 9, max: 11 })
    await steps(wrapper)[1].trigger('mousedown')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([11])
    // The plus button is disabled once it would cross max.
    await wrapper.setProps({ modelValue: 11 })
    expect(steps(wrapper)[1].attributes('disabled')).toBeDefined()
  })

  it('disables the minus button at the minimum', async () => {
    const wrapper = mountNumber({ modelValue: 9, min: 9 })
    expect(steps(wrapper)[0].attributes('disabled')).toBeDefined()
  })

  it('snaps to the step grid when stepStrictly is on', async () => {
    const wrapper = mountNumber({ modelValue: 0, min: 0, step: 5, stepStrictly: true })
    await wrapper.get('.xf-input-number__inner').trigger('focus')
    await wrapper.get('.xf-input-number__inner').setValue('7')
    await wrapper.get('.xf-input-number__inner').trigger('blur')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([5])
  })

  it('commits a typed number on blur', async () => {
    const wrapper = mountNumber({ modelValue: 1 })
    const field = wrapper.get('.xf-input-number__inner')
    await field.trigger('focus')
    await field.setValue('42')
    await field.trigger('blur')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([42])
    expect(wrapper.emitted('change')?.[0]).toEqual([42])
    expect(wrapper.emitted('blur')).toHaveLength(1)
  })

  it('treats an emptied field as null', async () => {
    const wrapper = mountNumber({ modelValue: 3 })
    const field = wrapper.get('.xf-input-number__inner')
    await field.trigger('focus')
    await field.setValue('')
    await field.trigger('blur')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([null])
  })

  it('reverts junk text to the last good value', async () => {
    const wrapper = mountNumber({ modelValue: 3 })
    const field = wrapper.get('.xf-input-number__inner')
    await field.trigger('focus')
    await field.setValue('abc')
    await field.trigger('blur')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    expect(inner(wrapper).value).toBe('3')
  })

  it('steps with the arrow keys', async () => {
    const wrapper = mountNumber({ modelValue: 5 })
    await wrapper.get('.xf-input-number__inner').trigger('keydown', { key: 'ArrowUp' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([6])
    await wrapper.get('.xf-input-number__inner').trigger('keydown', { key: 'ArrowDown' })
    expect(wrapper.emitted('update:modelValue')?.[1]).toEqual([4])
  })

  it('hides the buttons with controls=false', () => {
    expect(steps(mountNumber({ controls: false }))).toHaveLength(0)
  })

  it('does nothing when disabled or readonly', async () => {
    for (const props of [{ disabled: true }, { readonly: true }]) {
      const wrapper = mountNumber({ modelValue: 5, ...props })
      await wrapper.get('.xf-input-number__inner').trigger('keydown', { key: 'ArrowUp' })
      expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    }
  })

  it('labels the step buttons for screen readers', () => {
    const [minus, plus] = steps(mountNumber({ modelValue: 1 }))
    expect(minus.attributes('aria-label')).toBe('减少')
    expect(plus.attributes('aria-label')).toBe('增加')
  })

  it('follows an outside change of the model value while not editing', async () => {
    const wrapper = mountNumber({ modelValue: 1 })
    await wrapper.setProps({ modelValue: 99 })
    expect(inner(wrapper).value).toBe('99')
  })

  it('maps size and status onto modifier classes', () => {
    const wrapper = mountNumber({ size: 'small', status: 'error' })
    expect(wrapper.classes()).toContain('xf-input-number--small')
    expect(wrapper.classes()).toContain('is-error')
  })
})
