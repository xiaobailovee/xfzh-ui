import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'
import XfCalendar from './Calendar.vue'

describe('XfCalendar', () => {
  it('selects a day in the current month', async () => {
    const wrapper = mount(XfCalendar, {
      props: { modelValue: new Date(2026, 8, 1) },
      attachTo: document.body,
    })
    await wrapper.get('[data-date="2026-09-15"]').trigger('click')
    await nextTick()
    const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date
    expect(emitted).toBeInstanceOf(Date)
    expect(emitted.getFullYear()).toBe(2026)
    expect(emitted.getMonth()).toBe(8)
    expect(emitted.getDate()).toBe(15)
    wrapper.unmount()
  })

  it('does not select a disabled day', async () => {
    const wrapper = mount(XfCalendar, {
      props: {
        modelValue: new Date(2026, 8, 1),
        disabledDate: (date: Date) => date.getDate() === 15,
      },
    })
    await wrapper.get('[data-date="2026-09-15"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    wrapper.unmount()
  })

  it('shows twelve months and selects the first day of one', async () => {
    const wrapper = mount(XfCalendar, {
      props: { modelValue: new Date(2026, 0, 1), mode: 'year' },
      attachTo: document.body,
    })
    const months = wrapper.findAll('[data-month]')
    expect(months).toHaveLength(12)
    await months[8].trigger('click')
    await nextTick()
    const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date
    expect(emitted.getFullYear()).toBe(2026)
    expect(emitted.getMonth()).toBe(8)
    expect(emitted.getDate()).toBe(1)
    expect(wrapper.emitted('update:mode')?.at(-1)?.[0]).toBe('month')
    wrapper.unmount()
  })

  it('shows the festival under that day', () => {
    const wrapper = mount(XfCalendar, {
      props: { modelValue: new Date(2026, 8, 1), festivals: true },
    })
    expect(wrapper.get('[data-date="2026-09-10"]').text()).toContain('教师节')
    expect(wrapper.get('[data-date="2026-09-23"]').text()).toContain('秋分')
    wrapper.unmount()
  })

  it('marks imported rest and work days', () => {
    const wrapper = mount(XfCalendar, {
      props: {
        modelValue: new Date(2026, 8, 1),
        holidays: [
          { date: '2026-09-26', type: 'rest' },
          { date: '2026-09-20', type: 'work' },
        ],
      },
    })
    expect(wrapper.get('[data-date="2026-09-26"]').text()).toContain('休')
    expect(wrapper.get('[data-date="2026-09-20"]').text()).toContain('班')
    expect(wrapper.get('[data-date="2026-09-26"]').attributes('data-holiday')).toBe('rest')
    wrapper.unmount()
  })

  it('opens a month list from the title and can return to today', async () => {
    const wrapper = mount(XfCalendar, {
      props: { modelValue: new Date(2026, 0, 2) },
      attachTo: document.body,
    })
    expect(wrapper.find('[data-action="reset"]').exists()).toBe(true)
    await wrapper.get('[data-action="title"]').trigger('click')
    expect(wrapper.find('[data-pick-month="6"]').exists()).toBe(true)
    expect(wrapper.find('[aria-label="上一月"]').exists()).toBe(true)
    await wrapper.get('.xf-calendar__mask').trigger('pointerdown')
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false)
    await wrapper.get('[data-action="title"]').trigger('click')
    await wrapper.get('[data-pick-month="6"]').trigger('click')
    expect(wrapper.find('[data-pick-month="6"]').exists()).toBe(false)
    expect(wrapper.get('[data-action="title"]').text()).toContain('6月')
    await wrapper.get('[data-action="reset"]').trigger('click')
    const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Date
    const today = new Date()
    expect(emitted.getFullYear()).toBe(today.getFullYear())
    expect(emitted.getMonth()).toBe(today.getMonth())
    expect(emitted.getDate()).toBe(today.getDate())
    wrapper.unmount()
  })

  it('marks Sundays and starts the week on the configured day', () => {
    const wrapper = mount(XfCalendar, {
      props: { modelValue: new Date(2026, 8, 1), firstDayOfWeek: 0, sundayColor: '#c25b56' },
    })
    expect(wrapper.find('.xf-calendar__weekday').text()).toBe('日')
    expect(wrapper.find('.xf-calendar__cell.is-sunday').exists()).toBe(true)
    wrapper.unmount()
  })

  it('accepts a square selected style', () => {
    const wrapper = mount(XfCalendar, {
      props: {
        modelValue: new Date(2026, 8, 1),
        selectedStyle: { shape: 'square', color: '#2e8ba8', radius: '6px' },
      },
    })
    const style = wrapper.attributes('style') ?? ''
    expect(style).toContain('--xf-calendar-selected-radius: 6px')
    expect(style).toContain('--xf-calendar-selected-bg: #2e8ba8')
    wrapper.unmount()
  })
})
