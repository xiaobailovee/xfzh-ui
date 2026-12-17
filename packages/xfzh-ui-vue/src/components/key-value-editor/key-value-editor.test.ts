import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfKeyValueEditor from './KeyValueEditor.vue'
import { duplicateKeys, fromKeyValueObject, toKeyValueObject } from './key-value-editor'

describe('key-value-editor helpers', () => {
  it('detects duplicate keys ignoring blanks', () => {
    const dup = duplicateKeys([
      { key: 'a', value: '1' },
      { key: 'b', value: '2' },
      { key: 'a', value: '3' },
      { key: '', value: 'x' },
      { key: '', value: 'y' },
    ])
    expect([...dup]).toEqual(['a'])
  })

  it('converts between object and list', () => {
    const list = fromKeyValueObject({ a: '1', b: '2' })
    expect(list).toEqual([{ key: 'a', value: '1' }, { key: 'b', value: '2' }])
    expect(toKeyValueObject([...list, { key: 'a', value: '9' }, { key: ' ', value: 'x' }])).toEqual({ a: '9', b: '2' })
  })
})

describe('XfKeyValueEditor', () => {
  it('renders rows and adds a new one with empty key/value', async () => {
    const wrapper = mount(XfKeyValueEditor, {
      props: { modelValue: [{ key: 'a', value: '1' }, { key: 'b', value: '2' }] },
    })
    expect(wrapper.findAll('.xf-key-value-editor__row').length).toBe(2)
    await wrapper.find('.xf-key-value-editor__add').trigger('click')
    expect(wrapper.findAll('.xf-key-value-editor__row').length).toBe(3)
    expect(wrapper.emitted('update:modelValue')?.[0]?.[0]).toHaveLength(3)
    expect(wrapper.emitted('add')).toBeTruthy()
  })

  it('updates key and value inputs', async () => {
    const wrapper = mount(XfKeyValueEditor, { props: { modelValue: [{ key: 'a', value: '1' }] } })
    const inputs = wrapper.findAll('input')
    await inputs[0].setValue('host')
    await inputs[1].setValue('127.0.0.1')
    const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as Array<{ key: string; value: string }>
    expect(emitted[0]).toEqual({ key: 'host', value: '127.0.0.1' })
  })

  it('removes rows and respects max limit', async () => {
    const wrapper = mount(XfKeyValueEditor, {
      props: { modelValue: [{ key: 'a', value: '1' }, { key: 'b', value: '2' }], max: 2 },
    })
    expect(wrapper.find('.xf-key-value-editor__add').exists()).toBe(false)
    await wrapper.findAll('.xf-key-value-editor__remove')[0].trigger('click')
    expect(wrapper.findAll('.xf-key-value-editor__row').length).toBe(1)
    expect(wrapper.emitted('remove')?.[0]).toEqual([0])
  })

  it('marks duplicate keys', () => {
    const wrapper = mount(XfKeyValueEditor, {
      props: {
        modelValue: [
          { key: 'a', value: '1' },
          { key: 'a', value: '2' },
        ],
      },
    })
    expect(wrapper.findAll('.xf-key-value-editor__input--key.is-error').length).toBe(2)
  })

  it('shows empty state when no rows', () => {
    const wrapper = mount(XfKeyValueEditor, { props: { modelValue: [] } })
    expect(wrapper.find('.xf-key-value-editor__empty').text()).toBe('暂无键值对')
  })
})
