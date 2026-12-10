import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it } from 'vitest'
import XfSelect from './Select.vue'

const options = [
  { label: '北京', value: 'bj' },
  { label: '上海', value: 'sh' },
  { label: '广州', value: 'gz', disabled: true },
]

const mountSelect = (props: Record<string, unknown> = {}, slots = {}) =>
  mount(XfSelect, { props: { options, ...props }, slots, attachTo: document.body })

const panel = () => document.body.querySelector('.xf-select__panel') as HTMLElement | null

describe('XfSelect', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('shows the placeholder until a value is picked', async () => {
    const wrapper = mountSelect()
    expect(wrapper.get('.xf-select__placeholder').text()).toBe('请选择')

    await wrapper.get('.xf-select__trigger').trigger('click')
    await nextTick()
    expect(panel()).not.toBeNull()

    const item = panel()!.querySelectorAll('.xf-select__option')[1] as HTMLElement
    item.click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['sh'])
    expect(wrapper.emitted('change')?.[0]).toEqual(['sh'])
    wrapper.unmount()
  })

  it('shows the selected label and closes after a single pick', async () => {
    const wrapper = mountSelect({ modelValue: 'bj' })
    expect(wrapper.get('.xf-select__value').text()).toBe('北京')

    await wrapper.get('.xf-select__trigger').trigger('click')
    await nextTick()
    ;(panel()!.querySelectorAll('.xf-select__option')[1] as HTMLElement).click()
    await nextTick()
    expect(panel()).toBeNull()
    wrapper.unmount()
  })

  it('toggles values in multiple mode and keeps the panel open', async () => {
    const wrapper = mountSelect({ multiple: true, modelValue: ['bj'] })
    await wrapper.get('.xf-select__trigger').trigger('click')
    await nextTick()

    ;(panel()!.querySelectorAll('.xf-select__option')[1] as HTMLElement).click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['bj', 'sh']])
    expect(panel()).not.toBeNull()

    // Clicking a selected option takes it out again.
    await wrapper.setProps({ modelValue: ['bj', 'sh'] })
    ;(panel()!.querySelectorAll('.xf-select__option')[0] as HTMLElement).click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['sh']])
    wrapper.unmount()
  })

  it('renders one tag per picked value and collapses the rest', async () => {
    const wrapper = mountSelect({ multiple: true, modelValue: ['bj', 'sh'], maxTagCount: 1 })
    const tags = wrapper.findAll('.xf-select__tag')
    expect(tags[0].text()).toContain('北京')
    expect(tags[1].text()).toBe('+1')
    wrapper.unmount()
  })

  it('removes a tag without opening the panel', async () => {
    const wrapper = mountSelect({ multiple: true, modelValue: ['bj', 'sh'] })
    await wrapper.get('.xf-select__tag .xf-icon').trigger('click')
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['sh']])
    expect(panel()).toBeNull()
    wrapper.unmount()
  })

  it('never picks a disabled option', async () => {
    const wrapper = mountSelect()
    await wrapper.get('.xf-select__trigger').trigger('click')
    await nextTick()
    ;(panel()!.querySelectorAll('.xf-select__option')[2] as HTMLElement).click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
    wrapper.unmount()
  })

  it('filters options while typing and reports the query', async () => {
    const wrapper = mountSelect({ filterable: true })
    const input = wrapper.get('.xf-select__search')
    await input.setValue('广')
    await nextTick()
    expect(wrapper.emitted('search')?.[0]).toEqual(['广'])
    expect(panel()!.querySelectorAll('.xf-select__option')).toHaveLength(1)
    wrapper.unmount()
  })

  it('uses a custom filterOption when given', async () => {
    const wrapper = mountSelect({
      filterable: true,
      filterOption: (query: string, option: { label: string }) => option.label.startsWith(query),
    })
    await wrapper.get('.xf-select__search').setValue('上')
    await nextTick()
    expect(panel()!.querySelectorAll('.xf-select__option')).toHaveLength(1)
    expect(panel()!.textContent).toContain('上海')
    wrapper.unmount()
  })

  it('says so when nothing matches', async () => {
    const wrapper = mountSelect({ filterable: true })
    await wrapper.get('.xf-select__search').setValue('zzz')
    await nextTick()
    expect(panel()!.querySelector('.xf-select__empty')?.textContent).toContain('无匹配结果')
    wrapper.unmount()
  })

  it('clears the value and emits clear', async () => {
    const wrapper = mountSelect({ clearable: true, modelValue: 'bj' })
    await wrapper.get('.xf-select__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([undefined])
    expect(wrapper.emitted('clear')).toHaveLength(1)
    wrapper.unmount()
  })

  it('hides the clear icon when there is nothing to clear', () => {
    expect(mountSelect({ clearable: true }).find('.xf-select__clear').exists()).toBe(false)
    // Multiple mode looks at the array, not the raw value.
    expect(mountSelect({ clearable: true, multiple: true, modelValue: [] }).find('.xf-select__clear').exists()).toBe(false)
  })

  it('does not open or pick when disabled', async () => {
    const wrapper = mountSelect({ disabled: true })
    await wrapper.get('.xf-select__trigger').trigger('click')
    await nextTick()
    expect(panel()).toBeNull()
    expect(wrapper.get('.xf-select__trigger').attributes('aria-disabled')).toBe('true')
    wrapper.unmount()
  })

  it('moves the active option with the arrow keys and picks it with Enter', async () => {
    const wrapper = mountSelect()
    const trigger = wrapper.get('.xf-select__trigger')
    await trigger.trigger('keydown', { key: 'ArrowDown' })   // opens
    await nextTick()
    await trigger.trigger('keydown', { key: 'ArrowDown' })   // 上海
    await nextTick()
    const optionsNow = panel()!.querySelectorAll('.xf-select__option')
    expect(optionsNow[1].classList.contains('is-active')).toBe(true)

    await trigger.trigger('keydown', { key: 'Enter' })
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['sh'])
    wrapper.unmount()
  })

  it('wraps the active index in both directions', async () => {
    const wrapper = mountSelect()
    const trigger = wrapper.get('.xf-select__trigger')
    await trigger.trigger('keydown', { key: 'ArrowUp' })
    await nextTick()
    await trigger.trigger('keydown', { key: 'ArrowUp' })    // from 0 back to the last
    await nextTick()
    const last = panel()!.querySelectorAll('.xf-select__option')[2]
    expect(last.classList.contains('is-active')).toBe(true)
    wrapper.unmount()
  })

  it('closes on Escape', async () => {
    const wrapper = mountSelect()
    await wrapper.get('.xf-select__trigger').trigger('click')
    await nextTick()
    expect(panel()).not.toBeNull()
    await wrapper.get('.xf-select__trigger').trigger('keydown', { key: 'Escape' })
    await nextTick()
    expect(panel()).toBeNull()
    wrapper.unmount()
  })

  it('exposes combobox and listbox semantics', async () => {
    const wrapper = mountSelect({ modelValue: 'bj' })
    const trigger = wrapper.get('.xf-select__trigger')
    expect(trigger.attributes('role')).toBe('combobox')
    expect(trigger.attributes('aria-haspopup')).toBe('listbox')
    expect(trigger.attributes('aria-expanded')).toBe('false')

    await trigger.trigger('click')
    await nextTick()
    expect(trigger.attributes('aria-expanded')).toBe('true')
    expect(panel()!.getAttribute('role')).toBe('listbox')
    const selected = panel()!.querySelector('[aria-selected="true"]')
    expect(selected?.textContent).toContain('北京')
    wrapper.unmount()
  })

  it('lets the option slot replace the default label', async () => {
    const wrapper = mountSelect({}, { option: '<template #option="{ option }"><b>★{{ option.label }}</b></template>' })
    await wrapper.get('.xf-select__trigger').trigger('click')
    await nextTick()
    expect(panel()!.querySelector('.xf-select__option b')?.textContent).toBe('★北京')
    wrapper.unmount()
  })

  it('marks the control with error and size modifiers', () => {
    const wrapper = mountSelect({ status: 'error', size: 'large' })
    expect(wrapper.classes()).toContain('is-error')
    expect(wrapper.classes()).toContain('xf-select--large')
  })
})
