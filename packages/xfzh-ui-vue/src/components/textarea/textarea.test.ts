import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfTextarea from './Textarea.vue'

const mountArea = (props: Record<string, unknown> = {}) => mount(XfTextarea, { props })

const inner = (wrapper: ReturnType<typeof mountArea>) =>
  wrapper.get('.xf-textarea__inner').element as HTMLTextAreaElement

describe('XfTextarea', () => {
  it('renders the value, placeholder and row count', () => {
    const wrapper = mountArea({ modelValue: '一段文字', rows: 5 })
    expect(inner(wrapper).value).toBe('一段文字')
    expect(inner(wrapper).rows).toBe(5)
    expect(inner(wrapper).placeholder).toBe('请输入')
  })

  it('defaults to three rows', () => {
    expect(inner(mountArea()).rows).toBe(3)
  })

  it('emits update and input while typing', async () => {
    const wrapper = mountArea()
    await wrapper.get('.xf-textarea__inner').setValue('换行\n文字')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['换行\n文字'])
    expect(wrapper.emitted('input')?.[0]).toEqual(['换行\n文字'])
  })

  it('reports change, focus and blur', async () => {
    const wrapper = mountArea({ modelValue: 'x' })
    const area = wrapper.get('.xf-textarea__inner')
    await area.trigger('change')
    await area.trigger('focus')
    await area.trigger('blur')
    expect(wrapper.emitted('change')).toHaveLength(1)
    expect(wrapper.emitted('focus')).toHaveLength(1)
    expect(wrapper.emitted('blur')).toHaveLength(1)
  })

  it('shows a word count only with a limit', () => {
    expect(mountArea({ modelValue: 'abc' }).find('.xf-textarea__count').exists()).toBe(false)
    const wrapper = mountArea({ modelValue: 'abc', maxlength: 100, showWordLimit: true })
    expect(wrapper.get('.xf-textarea__count').text()).toBe('3/100')
  })

  it('counts the value as it changes', async () => {
    const wrapper = mountArea({ modelValue: '', maxlength: 10, showWordLimit: true })
    await wrapper.setProps({ modelValue: '五个字' })
    expect(wrapper.get('.xf-textarea__count').text()).toBe('3/10')
  })

  it('passes maxlength and readonly to the native element', () => {
    const wrapper = mountArea({ maxlength: 20, readonly: true, name: 'note', id: 'note' })
    const element = inner(wrapper)
    expect(element.getAttribute('maxlength')).toBe('20')
    expect(element.readOnly).toBe(true)
    expect(element.name).toBe('note')
    expect(element.id).toBe('note')
  })

  it('stops accepting input when disabled', () => {
    const wrapper = mountArea({ disabled: true })
    expect(inner(wrapper).disabled).toBe(true)
    expect(wrapper.classes()).toContain('is-disabled')
  })

  it('maps the resize mode onto a modifier class', () => {
    // none is renamed to "fixed" so the class never collides with a CSS keyword.
    expect(mountArea({ resize: 'vertical' }).classes()).toContain('xf-textarea--vertical')
    expect(mountArea({ resize: 'both' }).classes()).toContain('xf-textarea--both')
    expect(mountArea({ resize: 'none' }).classes()).toContain('xf-textarea--fixed')
    expect(mountArea().classes()).toContain('xf-textarea--vertical')
  })

  it('marks the error status', () => {
    expect(mountArea({ status: 'error' }).classes()).toContain('is-error')
  })
})
