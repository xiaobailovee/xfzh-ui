import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it } from 'vitest'
import XfTimePicker from './TimePicker.vue'

const mountPicker = (props: Record<string, unknown> = {}) =>
  mount(XfTimePicker, { props, attachTo: document.body })

const panel = () => document.body.querySelector('.xf-time-picker__panel') as HTMLElement | null

/** The page renders one input per side; type into it and press Enter. */
async function typeTime(wrapper: ReturnType<typeof mountPicker>, index: number, text: string) {
  const input = wrapper.findAll('.xf-time-picker__input')[index]
  await input.setValue(text)
  await input.trigger('keydown', { key: 'Enter' })
  await nextTick()
}

const at = (h: number, m = 0, s = 0) => {
  const date = new Date(2026, 4, 20)
  date.setHours(h, m, s, 0)
  return date
}

describe('XfTimePicker', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('shows the placeholder and formats an existing value', () => {
    expect(mountPicker().get('.xf-time-picker__input').attributes('placeholder')).toBe('请选择时间')

    const wrapper = mountPicker({ modelValue: at(9, 30) })
    expect((wrapper.get('.xf-time-picker__input').element as HTMLInputElement).value).toBe('09:30:00')
  })

  it('opens the panel on focus and closes it on Escape', async () => {
    const wrapper = mountPicker()
    await wrapper.get('.xf-time-picker__input').trigger('focus')
    await nextTick()
    expect(panel()).not.toBeNull()

    await wrapper.get('.xf-time-picker__control').trigger('keydown', { key: 'Escape' })
    await nextTick()
    expect(panel()).toBeNull()
    wrapper.unmount()
  })

  it('does not open when disabled or readonly', async () => {
    for (const props of [{ disabled: true }, { readonly: true }]) {
      const wrapper = mountPicker(props)
      await wrapper.get('.xf-time-picker__input').trigger('focus')
      await nextTick()
      expect(panel()).toBeNull()
      wrapper.unmount()
    }
  })

  it('commits a typed time on Enter', async () => {
    const wrapper = mountPicker()
    await typeTime(wrapper, 0, '14:05:30')
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0] as Date
    expect(value).toBeInstanceOf(Date)
    expect([value.getHours(), value.getMinutes(), value.getSeconds()]).toEqual([14, 5, 30])
    expect(wrapper.emitted('change')).toHaveLength(1)
    wrapper.unmount()
  })

  it('puts a typed time onto the day of the current value', async () => {
    const wrapper = mountPicker({ modelValue: at(8, 0) })
    await typeTime(wrapper, 0, '20:15:00')
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0] as Date
    expect([value.getDate(), value.getHours(), value.getMinutes()]).toEqual([20, 20, 15])
    wrapper.unmount()
  })

  it('ignores an unparseable entry and puts the old text back', async () => {
    const wrapper = mountPicker({ modelValue: at(7, 0) })
    await typeTime(wrapper, 0, 'not-a-time')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    await nextTick()
    expect((wrapper.get('.xf-time-picker__input').element as HTMLInputElement).value).toBe('07:00:00')
    wrapper.unmount()
  })

  it('does not accept typed text when not editable', async () => {
    const wrapper = mountPicker({ modelValue: at(7, 0), editable: false })
    const input = wrapper.get('.xf-time-picker__input')
    expect(input.attributes('readonly')).toBeDefined()
    await typeTime(wrapper, 0, '11:00:00')
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    wrapper.unmount()
  })

  it('serializes with valueFormat', async () => {
    const wrapper = mountPicker({ valueFormat: 'HH:mm' })
    await typeTime(wrapper, 0, '16:45:00')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['16:45'])
    wrapper.unmount()
  })

  it('parses a string model value using the same format', () => {
    const wrapper = mountPicker({ modelValue: '13:20', valueFormat: 'HH:mm' })
    expect((wrapper.get('.xf-time-picker__input').element as HTMLInputElement).value).toBe('13:20:00')
    wrapper.unmount()
  })

  it('handles a range, ordering the two ends', async () => {
    const wrapper = mountPicker({ range: true })
    expect(wrapper.findAll('.xf-time-picker__input')).toHaveLength(2)
    expect(wrapper.get('.xf-time-picker__separator').text()).toBe('至')

    // Both ends must parse before anything is committed — see the next test.
    const inputs = wrapper.findAll('.xf-time-picker__input')
    await inputs[0].setValue('18:00:00')
    await inputs[1].setValue('09:00:00')
    await inputs[1].trigger('keydown', { key: 'Enter' })
    await nextTick()

    const value = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date[]
    expect(Array.isArray(value)).toBe(true)
    expect(value).toHaveLength(2)
    expect(value[0].getTime()).toBeLessThan(value[1].getTime())
    expect([value[0].getHours(), value[1].getHours()]).toEqual([9, 18])
    wrapper.unmount()
  })

  it('reverts a half-filled range instead of committing it', async () => {
    const wrapper = mountPicker({ range: true, modelValue: [at(9), at(17)] })
    const inputs = wrapper.findAll('.xf-time-picker__input')
    await inputs[0].setValue('06:00:00')
    await inputs[1].setValue('')            // the end is now unparseable
    await inputs[1].trigger('keydown', { key: 'Enter' })
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    expect((inputs[0].element as HTMLInputElement).value).toBe('09:00:00')
    wrapper.unmount()
  })

  it('renders a range value into both inputs', () => {
    const wrapper = mountPicker({ range: true, modelValue: [at(9), at(17)] })
    const inputs = wrapper.findAll('.xf-time-picker__input')
    expect((inputs[0].element as HTMLInputElement).value).toBe('09:00:00')
    expect((inputs[1].element as HTMLInputElement).value).toBe('17:00:00')
    wrapper.unmount()
  })

  it('clears to null and emits clear', async () => {
    const wrapper = mountPicker({ modelValue: at(10) })
    await wrapper.trigger('mouseenter')
    await nextTick()
    await wrapper.get('.xf-time-picker__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([null])
    expect(wrapper.emitted('clear')).toHaveLength(1)
    wrapper.unmount()
  })

  it('only shows the clear button while hovering over a value', async () => {
    const wrapper = mountPicker({ modelValue: at(10) })
    expect(wrapper.find('.xf-time-picker__clear').exists()).toBe(false)
    await wrapper.trigger('mouseenter')
    await nextTick()
    expect(wrapper.find('.xf-time-picker__clear').exists()).toBe(true)
    wrapper.unmount()
  })

  it('picks "此刻" from the footer', async () => {
    const wrapper = mountPicker()
    await wrapper.get('.xf-time-picker__input').trigger('focus')
    await nextTick()
    const now = panel()!.querySelector('.xf-time-picker__link') as HTMLElement
    expect(now.textContent).toContain('此刻')
    now.click()
    await nextTick()
    const value = wrapper.emitted('update:modelValue')?.[0]?.[0] as Date
    expect(Math.abs(value.getTime() - Date.now())).toBeLessThan(5000)
    expect(panel()).toBeNull()
    wrapper.unmount()
  })

  it('hides "此刻" for a range', async () => {
    const wrapper = mountPicker({ range: true })
    await wrapper.findAll('.xf-time-picker__input')[0].trigger('focus')
    await nextTick()
    expect(panel()!.querySelector('.xf-time-picker__link')).toBeNull()
    wrapper.unmount()
  })

  it('confirms the drafted time with the 确定 button', async () => {
    const wrapper = mountPicker()
    await wrapper.get('.xf-time-picker__input').trigger('focus')
    await nextTick()
    ;(panel()!.querySelector('.xf-time-picker__ok') as HTMLElement).click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toHaveLength(1)
    expect(panel()).toBeNull()
    wrapper.unmount()
  })

  it('applies a 12-hour pattern', () => {
    const wrapper = mountPicker({ use12Hours: true, modelValue: at(15, 0) })
    expect((wrapper.get('.xf-time-picker__input').element as HTMLInputElement).value).toBe('03:00:00 下午')
    wrapper.unmount()
  })

  it('exposes combobox and dialog semantics', async () => {
    const wrapper = mountPicker()
    const control = wrapper.get('.xf-time-picker__control')
    expect(control.attributes('role')).toBe('combobox')
    expect(control.attributes('aria-expanded')).toBe('false')
    await wrapper.get('.xf-time-picker__input').trigger('focus')
    await nextTick()
    expect(control.attributes('aria-expanded')).toBe('true')
    expect(panel()!.getAttribute('role')).toBe('dialog')
    wrapper.unmount()
  })

  it('marks disabled, range and status modifiers', () => {
    const wrapper = mountPicker({ disabled: true, range: true, status: 'error', size: 'small' })
    expect(wrapper.classes()).toContain('is-disabled')
    expect(wrapper.classes()).toContain('is-range')
    expect(wrapper.classes()).toContain('is-error')
    expect(wrapper.classes()).toContain('xf-time-picker--small')
  })
})
