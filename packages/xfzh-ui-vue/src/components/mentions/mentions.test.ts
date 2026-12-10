import { flushPromises, mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import XfMentions from './Mentions.vue'

const options = [
  { value: 'zhangsan', label: '张三' },
  { value: 'lisi', label: '李四' },
  { value: 'wangwu', label: '王五', disabled: true },
]

const mountMentions = (props: Record<string, unknown> = {}) =>
  mount(XfMentions, { props: { options, ...props }, attachTo: document.body })

const panel = () => document.body.querySelector('.xf-mentions__panel') as HTMLElement | null
const rows = () => Array.from(panel()?.querySelectorAll('.xf-mentions__option') ?? []) as HTMLElement[]

/**
 * Type into the textarea the way a controlled component sees it: the DOM value and the
 * model value both move, then the caret is put at the end and input fires.
 */
async function type(wrapper: ReturnType<typeof mountMentions>, text: string) {
  const area = wrapper.get('.xf-mentions__inner')
  const element = area.element as HTMLTextAreaElement
  element.value = text
  element.setSelectionRange(text.length, text.length)
  await wrapper.setProps({ modelValue: text })
  await area.trigger('input')
  // Opening the popper measures the trigger, which resolves on a microtask.
  await flushPromises()
  await nextTick()
}

describe('XfMentions', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('renders a textarea with the given placeholder and rows', () => {
    const wrapper = mountMentions({ rows: 5 })
    const area = wrapper.get('.xf-mentions__inner')
    expect(area.element.tagName).toBe('TEXTAREA')
    expect(area.attributes('rows')).toBe('5')
    expect(area.attributes('placeholder')).toBe('输入 @ 提及')
  })

  it('opens the panel once a prefix is typed', async () => {
    const wrapper = mountMentions()
    expect(panel()).toBeNull()
    await type(wrapper, '@')
    expect(panel()).not.toBeNull()
    expect(rows()).toHaveLength(3)
    expect(wrapper.emitted('search')?.[0]).toEqual(['', '@'])
  })

  it('filters by the text after the prefix', async () => {
    const wrapper = mountMentions()
    await type(wrapper, '@李')
    expect(rows().map((row) => row.textContent)).toEqual(['李四'])
  })

  it('matches the value as well as the label', async () => {
    const wrapper = mountMentions()
    await type(wrapper, '@zhang')
    expect(rows().map((row) => row.textContent)).toEqual(['张三'])
  })

  it('uses a custom filterOption when given', async () => {
    const wrapper = mountMentions({
      filterOption: (query: string, option: { value: string }) => option.value.startsWith(query),
    })
    await type(wrapper, '@w')
    expect(rows()).toHaveLength(1)
  })

  it('closes when the prefix runs into whitespace', async () => {
    const wrapper = mountMentions()
    await type(wrapper, '@李')
    expect(panel()).not.toBeNull()
    await type(wrapper, '@李 ')
    expect(panel()).toBeNull()
  })

  it('closes when nothing matches', async () => {
    const wrapper = mountMentions()
    await type(wrapper, '@赵六')
    // The panel only renders while there is a match.
    expect(panel()).toBeNull()
  })

  it('inserts the picked value and spaces it off', async () => {
    const wrapper = mountMentions()
    await type(wrapper, '@李')
    rows()[0].click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['@lisi '])
    const [option, prefix] = wrapper.emitted('select')![0] as [{ value: string }, string]
    expect(option.value).toBe('lisi')
    expect(prefix).toBe('@')
    expect(panel()).toBeNull()
  })

  it('keeps the text around the mention', async () => {
    const wrapper = mountMentions()
    await type(wrapper, '请 @zh 看一下')
    // Put the caret right after "zh" (at index 5) so the rest of the sentence stays behind it.
    const area = wrapper.get('.xf-mentions__inner')
    ;(area.element as HTMLTextAreaElement).setSelectionRange(5, 5)
    await area.trigger('keyup')
    await area.trigger('click')
    await flushPromises()
    await nextTick()

    const first = rows().find((row) => row.textContent?.includes('张三'))
    expect(first).toBeTruthy()
    first!.click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['请 @zhangsan 看一下'])
  })

  it('honours a custom split', async () => {
    const wrapper = mountMentions({ split: '，' })
    await type(wrapper, '@李')
    rows()[0].click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['@lisi，'])
  })

  it('supports several prefixes and reports the one used', async () => {
    const wrapper = mountMentions({ prefix: ['@', '#'] })
    await type(wrapper, '#李')
    expect(wrapper.emitted('search')?.[0]).toEqual(['李', '#'])
    rows()[0].click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['#lisi '])
  })

  it('does not pick a disabled person', async () => {
    const wrapper = mountMentions()
    await type(wrapper, '@王')
    expect(rows()[0].disabled).toBe(true)
    rows()[0].click()
    await nextTick()
    expect(wrapper.emitted('select')).toBeFalsy()
  })

  it('moves the active row with the arrow keys and picks with Enter', async () => {
    const wrapper = mountMentions()
    await type(wrapper, '@')
    const area = wrapper.get('.xf-mentions__inner')

    await area.trigger('keydown', { key: 'ArrowDown' })
    await nextTick()
    expect(rows()[1].classList.contains('is-active')).toBe(true)

    await area.trigger('keydown', { key: 'ArrowUp' })
    await nextTick()
    expect(rows()[0].classList.contains('is-active')).toBe(true)

    await area.trigger('keydown', { key: 'Enter' })
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['@zhangsan '])
  })

  it('cycles through the list, and Enter on a disabled row does nothing', async () => {
    const wrapper = mountMentions({
      options: [
        { value: 'a', label: 'A' },
        { value: 'b', label: 'B', disabled: true },
      ],
    })
    await type(wrapper, '@')
    const area = wrapper.get('.xf-mentions__inner')
    await area.trigger('keydown', { key: 'ArrowDown' })
    await nextTick()
    expect(rows()[1].classList.contains('is-active')).toBe(true)

    await area.trigger('keydown', { key: 'Enter' })
    await nextTick()
    expect(wrapper.emitted('select')).toBeFalsy()

    // From the last row the next ArrowDown wraps back to the first.
    await area.trigger('keydown', { key: 'ArrowDown' })
    await nextTick()
    expect(rows()[0].classList.contains('is-active')).toBe(true)
  })

  it('closes on Escape without touching the text', async () => {
    const wrapper = mountMentions()
    await type(wrapper, '@李')
    expect(panel()).not.toBeNull()
    await wrapper.get('.xf-mentions__inner').trigger('keydown', { key: 'Escape' })
    await nextTick()
    expect(panel()).toBeNull()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['@李'])
  })

  it('does not open while disabled', async () => {
    const wrapper = mountMentions({ disabled: true })
    await type(wrapper, '@')
    expect(panel()).toBeNull()
    expect(wrapper.get('.xf-mentions__inner').attributes('disabled')).toBeDefined()
  })

  it('lets the option slot style a row', async () => {
    const wrapper = mount(XfMentions, {
      props: { options },
      slots: { option: '<template #option="{ option }"><b>♥{{ option.label }}</b></template>' },
      attachTo: document.body,
    })
    await type(wrapper as ReturnType<typeof mountMentions>, '@')
    expect(rows()[0].querySelector('b')?.textContent).toBe('♥张三')
  })

  it('marks the error status', () => {
    const wrapper = mountMentions({ status: 'error' })
    expect(wrapper.classes()).toContain('is-error')
  })

  it('does not blow up on blur outside a form', async () => {
    // Blur only reaches a surrounding XfFormItem; standalone it is a no-op.
    const wrapper = mountMentions()
    await wrapper.get('.xf-mentions__inner').trigger('blur')
    expect(wrapper.emitted('blur')).toBeUndefined()
  })

  it('exposes listbox semantics on the panel', async () => {
    const wrapper = mountMentions()
    await type(wrapper, '@')
    expect(panel()!.getAttribute('role')).toBe('listbox')
    void vi
  })
})
