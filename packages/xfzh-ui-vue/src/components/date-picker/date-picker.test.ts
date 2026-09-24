import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import XfDatePicker from './DatePicker.vue'

describe('XfDatePicker', () => {
  it('selects a day from the open panel', async () => {
    const wrapper = mount(XfDatePicker, {
      props: { modelValue: new Date(2026, 8, 1) },
      attachTo: document.body,
    })
    await wrapper.get('[role="combobox"]').trigger('click')
    await nextTick()
    const cell = document.body.querySelector('[data-date="2026-09-15"]') as HTMLButtonElement | null
    expect(cell).toBeTruthy()
    cell?.click()
    await nextTick()
    const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date
    expect(emitted).toBeInstanceOf(Date)
    expect(emitted.getFullYear()).toBe(2026)
    expect(emitted.getMonth()).toBe(8)
    expect(emitted.getDate()).toBe(15)
    wrapper.unmount()
  })
})
