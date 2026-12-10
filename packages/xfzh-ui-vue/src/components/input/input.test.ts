import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfInput from './Input.vue'

const mountInput = (props: Record<string, unknown> = {}, slots = {}) =>
  mount(XfInput, { props, slots })

const inner = (wrapper: ReturnType<typeof mountInput>) =>
  wrapper.get('.xf-input__inner').element as HTMLInputElement

describe('XfInput', () => {
  it('renders the model value and the placeholder', () => {
    const wrapper = mountInput({ modelValue: '溪蓝' })
    expect(inner(wrapper).value).toBe('溪蓝')
    expect(inner(wrapper).placeholder).toBe('请输入')
  })

  it('emits update and input while typing', async () => {
    const wrapper = mountInput()
    await wrapper.get('.xf-input__inner').setValue('新值')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['新值'])
    expect(wrapper.emitted('input')?.[0]).toEqual(['新值'])
  })

  it('reports change and blur', async () => {
    const wrapper = mountInput({ modelValue: 'a' })
    await wrapper.get('.xf-input__inner').trigger('change')
    await wrapper.get('.xf-input__inner').trigger('blur')
    expect(wrapper.emitted('change')).toHaveLength(1)
    expect(wrapper.emitted('blur')).toHaveLength(1)
    expect(wrapper.classes()).not.toContain('is-focus')
  })

  it('marks the focused state', async () => {
    const wrapper = mountInput()
    await wrapper.get('.xf-input__inner').trigger('focus')
    expect(wrapper.classes()).toContain('is-focus')
    expect(wrapper.emitted('focus')).toHaveLength(1)
  })

  it('clears the value through the clear button', async () => {
    const wrapper = mountInput({ modelValue: 'abc', clearable: true })
    await wrapper.get('.xf-input__inner').trigger('focus')
    expect(wrapper.emitted('clear')).toBeFalsy()

    const clear = wrapper.get('.xf-input__action')
    expect(clear.attributes('aria-label')).toBe('清空')
    await clear.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([''])
    expect(wrapper.emitted('clear')).toHaveLength(1)
  })

  it('only shows the clear button with a value and when clearable', async () => {
    expect(mountInput({ modelValue: 'x' }).find('.xf-input__action').exists()).toBe(false)
    const empty = mountInput({ modelValue: '', clearable: true })
    await empty.get('.xf-input__inner').trigger('focus')
    expect(empty.find('.xf-input__action').exists()).toBe(false)
  })

  it('hides the clear button when disabled or readonly', async () => {
    for (const props of [{ disabled: true }, { readonly: true }]) {
      const wrapper = mountInput({ modelValue: 'abc', clearable: true, ...props })
      await wrapper.get('.xf-input__inner').trigger('focus')
      expect(wrapper.find('.xf-input__action').exists()).toBe(false)
    }
  })

  it('renders the prefix and suffix affixes', () => {
    const wrapper = mountInput({ prefixIcon: 'search', suffixIcon: 'calendar' })
    expect(wrapper.findAll('.xf-input__affix').length).toBeGreaterThanOrEqual(2)
    const icons = wrapper.findAll('.xf-input__affix .xf-icon')
    expect(icons.map((icon) => icon.attributes('aria-label'))).toEqual(
      expect.arrayContaining(['search', 'calendar']),
    )
  })

  it('renders prepend and append slots as addons', () => {
    const wrapper = mountInput({}, {
      prepend: '<span>https://</span>',
      append: '<button>搜索</button>',
    })
    expect(wrapper.findAll('.xf-input__addon')).toHaveLength(2)
    expect(wrapper.text()).toContain('https://')
    expect(wrapper.text()).toContain('搜索')
  })

  it('passes the native attributes through', () => {
    const wrapper = mountInput({
      type: 'password', maxlength: 12, name: 'pwd', id: 'pwd', autocomplete: 'new-password', readonly: true,
    })
    const element = inner(wrapper)
    expect(element.type).toBe('password')
    expect(element.getAttribute('maxlength')).toBe('12')
    expect(element.name).toBe('pwd')
    expect(element.id).toBe('pwd')
    expect(element.autocomplete).toBe('new-password')
    expect(element.readOnly).toBe(true)
  })

  it('stops accepting input when disabled', () => {
    const wrapper = mountInput({ disabled: true })
    expect(inner(wrapper).disabled).toBe(true)
    expect(wrapper.classes()).toContain('is-disabled')
  })

  it('maps size and status onto modifier classes', () => {
    const wrapper = mountInput({ size: 'large', status: 'success' })
    expect(wrapper.classes()).toContain('xf-input--large')
    expect(wrapper.classes()).toContain('is-success')
  })

  it('has a plain textarea-free shell with no addons by default', () => {
    const wrapper = mountInput()
    expect(wrapper.findAll('.xf-input__addon')).toHaveLength(0)
    expect(wrapper.find('.xf-input__affix').exists()).toBe(false)
  })
})
