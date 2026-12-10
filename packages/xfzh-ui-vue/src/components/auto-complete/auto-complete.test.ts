import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it } from 'vitest'
import XfAutoComplete from './AutoComplete.vue'

const options = ['北京', { value: 'shanghai', label: '上海' }, { value: 'guangzhou', label: '广州', disabled: true }]

const mountAuto = (props: Record<string, unknown> = {}) =>
  mount(XfAutoComplete, { props: { options, ...props }, attachTo: document.body })

const panel = () => document.body.querySelector('.xf-auto-complete__panel') as HTMLElement | null
const labels = () =>
  Array.from(document.body.querySelectorAll('.xf-auto-complete__option')).map((item) => item.textContent)

/** Opening waits a tick for the popper to render and measure. */
async function focus(wrapper: ReturnType<typeof mountAuto>) {
  await wrapper.get('.xf-auto-complete__inner').trigger('focus')
  await nextTick()
  await nextTick()
}

describe('XfAutoComplete', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('renders the value and the placeholder', () => {
    const wrapper = mountAuto({ modelValue: '北' })
    const input = wrapper.get('.xf-auto-complete__inner').element as HTMLInputElement
    expect(input.value).toBe('北')
    expect(input.placeholder).toBe('请输入')
  })

  it('keeps the panel closed until focused', async () => {
    const wrapper = mountAuto()
    expect(panel()).toBeNull()
    await focus(wrapper)
    expect(panel()).not.toBeNull()
    wrapper.unmount()
  })

  it('accepts plain strings as options', async () => {
    const wrapper = mountAuto()
    await focus(wrapper)
    expect(labels()).toEqual(['北京', '上海', '广州'])
    wrapper.unmount()
  })

  it('filters on the label, ignoring case and padding', async () => {
    // Matching runs against what the user reads, so a value that differs from its label
    // is not searched.
    const wrapper = mountAuto({
      modelValue: '  NEw ',
      options: [{ value: 'n', label: 'New York' }, { value: 'b', label: '北京' }],
    })
    await focus(wrapper)
    expect(labels()).toEqual(['New York'])
    wrapper.unmount()
  })

  it('lets filterOption replace the built-in matching', async () => {
    const wrapper = mountAuto({
      modelValue: 'x',
      options: [{ value: 'bj', label: '北京' }, { value: 'sh', label: '上海' }],
      filterOption: (query: string, option: { value: string }) => option.value === 'sh',
    })
    await focus(wrapper)
    expect(labels()).toEqual(['上海'])
    wrapper.unmount()
  })

  it('emits the typed text while keeping the panel open', async () => {
    const wrapper = mountAuto()
    await wrapper.get('.xf-auto-complete__inner').setValue('广')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['广'])
    expect(wrapper.emitted('search')?.[0]).toEqual(['广'])
    // change is reserved for a committed value — a pick or a clear — not for typing.
    expect(wrapper.emitted('change')).toBeFalsy()
    await nextTick()
    expect(panel()).not.toBeNull()
    wrapper.unmount()
  })

  it('picks an option on click and closes the panel', async () => {
    const wrapper = mountAuto()
    await focus(wrapper)
    ;(panel()!.querySelectorAll('.xf-auto-complete__option')[1] as HTMLElement).click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['shanghai'])
    expect(wrapper.emitted('change')?.[0]).toEqual(['shanghai'])
    expect(wrapper.emitted('select')?.[0]).toEqual([{ value: 'shanghai', label: '上海' }])
    expect(panel()).toBeNull()
    wrapper.unmount()
  })

  it('refuses to pick a disabled option', async () => {
    const wrapper = mountAuto()
    await focus(wrapper)
    const third = panel()!.querySelectorAll('.xf-auto-complete__option')[2] as HTMLButtonElement
    expect(third.disabled).toBe(true)
    third.click()
    await nextTick()
    expect(wrapper.emitted('select')).toBeFalsy()
    wrapper.unmount()
  })

  it('moves the highlight with the arrow keys and wraps around', async () => {
    const wrapper = mountAuto()
    await focus(wrapper)
    const field = wrapper.get('.xf-auto-complete__inner')
    const activeLabel = () =>
      (document.body.querySelector('.xf-auto-complete__option.is-active') as HTMLElement | null)?.textContent

    expect(activeLabel()).toBe('北京')
    await field.trigger('keydown', { key: 'ArrowDown' })
    expect(activeLabel()).toBe('上海')
    await field.trigger('keydown', { key: 'ArrowDown' })
    expect(activeLabel()).toBe('广州')
    await field.trigger('keydown', { key: 'ArrowDown' })
    expect(activeLabel()).toBe('北京')
    await field.trigger('keydown', { key: 'ArrowUp' })
    expect(activeLabel()).toBe('广州')
    wrapper.unmount()
  })

  it('picks the highlighted option on Enter', async () => {
    const wrapper = mountAuto()
    await focus(wrapper)
    const field = wrapper.get('.xf-auto-complete__inner')
    await field.trigger('keydown', { key: 'ArrowDown' })
    await field.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['shanghai'])
    wrapper.unmount()
  })

  it('closes on Escape', async () => {
    const wrapper = mountAuto()
    await focus(wrapper)
    await wrapper.get('.xf-auto-complete__inner').trigger('keydown', { key: 'Escape' })
    await nextTick()
    expect(panel()).toBeNull()
    wrapper.unmount()
  })

  it('clears the value through the clear button', async () => {
    const wrapper = mountAuto({ modelValue: '北京', clearable: true })
    await wrapper.get('.xf-auto-complete__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([''])
    expect(wrapper.emitted('change')?.[0]).toEqual([''])
    expect(wrapper.emitted('clear')).toHaveLength(1)
    wrapper.unmount()
  })

  it('shows the clear button only with a value when clearable', () => {
    expect(mountAuto({ modelValue: 'x' }).find('.xf-auto-complete__clear').exists()).toBe(false)
    expect(mountAuto({ modelValue: '', clearable: true }).find('.xf-auto-complete__clear').exists()).toBe(false)
  })

  it('maps size, status and disabled onto classes', () => {
    const wrapper = mountAuto({ size: 'lg', status: 'error', disabled: true })
    expect(wrapper.classes()).toContain('xf-auto-complete--lg')
    expect(wrapper.classes()).toContain('is-error')
    expect(wrapper.classes()).toContain('is-disabled')
    expect(wrapper.get('.xf-auto-complete__inner').attributes('disabled')).toBeDefined()
  })
})
