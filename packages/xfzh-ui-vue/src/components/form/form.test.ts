import { mount } from '@vue/test-utils'
import { defineComponent, nextTick, reactive, ref } from 'vue'
import { describe, expect, it } from 'vitest'
import XfForm from './Form.vue'
import XfFormItem from './FormItem.vue'
import XfInput from '../input/Input.vue'
import XfSwitch from '../switch/Switch.vue'
import XfInputNumber from '../input-number/InputNumber.vue'
import XfTextarea from '../textarea/Textarea.vue'
import XfCheckbox from '../checkbox/Checkbox.vue'
import XfCheckboxGroup from '../checkbox/CheckboxGroup.vue'
import XfRadioGroup from '../radio/RadioGroup.vue'
import XfSelect from '../select/Select.vue'
import XfRate from '../rate/Rate.vue'
import XfTransfer from '../transfer/Transfer.vue'
import XfUpload from '../upload/Upload.vue'
import XfCascader from '../cascader/Cascader.vue'
import XfTreeSelect from '../tree-select/TreeSelect.vue'
import XfAutoComplete from '../auto-complete/AutoComplete.vue'
import XfMentions from '../mentions/Mentions.vue'
import XfColorPicker from '../color-picker/ColorPicker.vue'
import { formatColor, parseColor } from '../color-picker/color'

describe('XfForm', () => {
  it('rejects empty required fields and resets them', async () => {
    const model = reactive<{ name: string }>({ name: '' })
    const wrapper = mount(XfForm, {
      props: {
        model,
        rules: { name: [{ required: true, message: '请填写名称' }] },
      },
      slots: {
        default: defineComponent({
          components: { XfFormItem, XfInput },
          setup() {
            return { model }
          },
          template: '<xf-form-item label="名称" prop="name"><xf-input :model-value="model.name" @update:model-value="model.name = $event" /></xf-form-item>',
        }),
      },
    })
    await expect(wrapper.vm.validate()).rejects.toMatchObject({ name: '请填写名称' })
    expect(wrapper.text()).toContain('请填写名称')
    model.name = '溪浮'
    await expect(wrapper.vm.validate()).resolves.toBe(true)
    wrapper.vm.resetFields()
    expect(model.name).toBe('')
  })

  it('places the suffix and the asterisk, and shows a status icon', async () => {
    const model = reactive({ name: '' })
    const wrapper = mount(XfForm, {
      props: {
        model,
        labelSuffix: '：',
        requireAsteriskPosition: 'right',
        statusIcon: true,
        rules: { name: [{ required: true, message: '请填写名称' }] },
      },
      slots: {
        default: defineComponent({
          components: { XfFormItem, XfInput },
          setup() {
            return { model }
          },
          template:
            '<xf-form-item label="名称" prop="name"><xf-input :model-value="model.name" @update:model-value="model.name = $event" /></xf-form-item>',
        }),
      },
    })
    expect(wrapper.text()).toContain('：')
    expect(wrapper.find('.xf-form__item').classes()).toContain('is-asterisk-right')
    await expect(wrapper.vm.validate()).rejects.toMatchObject({ name: '请填写名称' })
    expect(wrapper.find('.xf-form__status').attributes('aria-label')).toBeUndefined()
    expect(wrapper.find('.xf-form__status').find('[aria-label="close"]').exists()).toBe(true)
  })

  it('runs a custom validator and disables nested controls', async () => {
    const model = reactive({ code: 'no', on: false })
    const wrapper = mount(XfForm, {
      props: {
        model,
        disabled: true,
        rules: { code: [{ validator: (value: unknown) => value === 'xf' || '请输入 xf' }] },
      },
      slots: {
        default: defineComponent({
          components: { XfFormItem, XfInput, XfSwitch },
          setup() {
            return { model }
          },
          template:
            '<xf-form-item label="编码" prop="code"><xf-input :model-value="model.code" @update:model-value="model.code = $event" /></xf-form-item><xf-form-item label="开关"><xf-switch :model-value="model.on" /></xf-form-item>',
        }),
      },
    })
    await expect(wrapper.vm.validate()).rejects.toMatchObject({ code: '请输入 xf' })
    expect(wrapper.find('button').attributes('disabled')).toBeDefined()
  })
})

describe('XfInput', () => {
  it('emits text, clears it, and toggles password visibility', async () => {
    const wrapper = mount(XfInput, { props: { modelValue: '', clearable: true, type: 'password' } })
    await wrapper.find('input').setValue('secret')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['secret'])
    await wrapper.setProps({ modelValue: 'secret' })
    expect(wrapper.find('input').attributes('type')).toBe('password')
    await wrapper.find('[aria-label="显示密码"]').trigger('click')
    expect(wrapper.find('input').attributes('type')).toBe('text')
    await wrapper.find('[aria-label="清空"]').trigger('click')
    expect(wrapper.emitted('clear')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([''])
  })

  it('does not edit when disabled', async () => {
    const wrapper = mount(XfInput, { props: { disabled: true, modelValue: 'a' } })
    expect(wrapper.find('input').attributes('disabled')).toBeDefined()
  })
})

describe('XfTextarea', () => {
  it('emits the entered text', async () => {
    const wrapper = mount(XfTextarea, { props: { modelValue: '' } })
    await wrapper.find('textarea').setValue('第一行')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['第一行'])
  })
})

describe('XfInputNumber', () => {
  it('steps and clamps', async () => {
    const wrapper = mount(XfInputNumber, { props: { modelValue: 1, min: 0, max: 2, step: 1 } })
    await wrapper.find('[aria-label="增加"]').trigger('mousedown')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([2])
    await wrapper.setProps({ modelValue: 2 })
    await wrapper.find('[aria-label="增加"]').trigger('mousedown')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([2])
  })
})

describe('XfCheckbox', () => {
  it('toggles a single box and a group', async () => {
    const single = mount(XfCheckbox, { props: { modelValue: false, label: '同意' } })
    await single.find('input').trigger('change')
    expect(single.emitted('update:modelValue')?.[0]).toEqual([true])

    const group = mount(XfCheckboxGroup, {
      props: {
        modelValue: ['a'],
        options: [
          { label: '甲', value: 'a' },
          { label: '乙', value: 'b' },
        ],
      },
    })
    await group.findAll('input')[1]!.trigger('change')
    expect(group.emitted('update:modelValue')?.[0]).toEqual([['a', 'b']])
  })
})

describe('XfRadioGroup', () => {
  it('selects one option', async () => {
    const wrapper = mount(XfRadioGroup, {
      props: {
        modelValue: 'a',
        options: [
          { label: '甲', value: 'a' },
          { label: '乙', value: 'b' },
        ],
      },
      attachTo: document.body,
    })
    await wrapper.findAll('input')[1]!.trigger('change')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['b'])
    wrapper.unmount()
  })
})

describe('XfSelect', () => {
  const options = [
    { label: '溪蓝', value: 'blue' },
    { label: '松绿', value: 'green' },
  ]

  it('selects a single option and filters', async () => {
    const wrapper = mount(XfSelect, { props: { options, filterable: true }, attachTo: document.body })
    await wrapper.find('.xf-select__trigger').trigger('click')
    await nextTick()
    const items = document.body.querySelectorAll('.xf-select__option')
    expect(items).toHaveLength(2)
    ;(items[1] as HTMLButtonElement).click()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['green'])
    await wrapper.setProps({ modelValue: 'green' })
    await wrapper.find('input').setValue('溪')
    await nextTick()
    expect(document.body.querySelectorAll('.xf-select__option')).toHaveLength(1)
    wrapper.unmount()
  })
})

describe('XfCascader', () => {
  it('selects a leaf path', async () => {
    const wrapper = mount(XfCascader, {
      props: {
        options: [{ label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz' }] }],
      },
      attachTo: document.body,
    })
    await wrapper.find('.xf-cascader__trigger').trigger('click')
    await nextTick()
    ;(document.body.querySelector('.xf-cascader__option') as HTMLButtonElement).click()
    await nextTick()
    const columns = document.body.querySelectorAll('.xf-cascader__option')
    ;(columns[columns.length - 1] as HTMLButtonElement).click()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([['zj', 'hz']])
    wrapper.unmount()
  })
})

describe('XfTreeSelect', () => {
  it('selects a node and cascades descendants when multiple', async () => {
    const data = [{ label: '部门', value: 'dept', children: [{ label: '设计', value: 'design' }] }]
    const wrapper = mount(XfTreeSelect, { props: { data, multiple: true }, attachTo: document.body })
    await wrapper.find('.xf-tree-select__trigger').trigger('click')
    await nextTick()
    ;(document.body.querySelector('.xf-tree-select__expand') as HTMLButtonElement).click()
    await nextTick()
    ;(document.body.querySelector('.xf-tree-select__node') as HTMLButtonElement).click()
    expect(wrapper.emitted('update:modelValue')?.[0]?.[0]).toEqual(expect.arrayContaining(['dept', 'design']))
    wrapper.unmount()
  })
})

describe('XfAutoComplete', () => {
  it('inserts a suggestion', async () => {
    const wrapper = mount(XfAutoComplete, {
      props: { modelValue: '溪', options: ['溪蓝', '松绿'] },
      attachTo: document.body,
    })
    await wrapper.find('input').trigger('focus')
    await nextTick()
    ;(document.body.querySelector('.xf-auto-complete__option') as HTMLButtonElement).click()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['溪蓝'])
    wrapper.unmount()
  })
})

describe('XfMentions', () => {
  it('inserts a mention at the prefix', async () => {
    const wrapper = mount(XfMentions, {
      props: { modelValue: '@', options: [{ value: 'xf', label: '溪浮' }] },
      attachTo: document.body,
    })
    const area = wrapper.find('textarea')
    ;(area.element as HTMLTextAreaElement).selectionStart = 1
    await area.trigger('keyup')
    await area.trigger('click')
    await nextTick()
    ;(document.body.querySelector('.xf-mentions__option') as HTMLButtonElement).click()
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual(['@xf '])
    wrapper.unmount()
  })
})

describe('XfColorPicker', () => {
  it('parses and formats hex', () => {
    expect(formatColor(parseColor('#2e8ba8'), false)).toBe('#2e8ba8')
  })

  it('applies a preset', async () => {
    const wrapper = mount(XfColorPicker, { props: { modelValue: '#2e8ba8', presets: ['#cb5753'] }, attachTo: document.body })
    await wrapper.find('.xf-color-picker__trigger').trigger('click')
    await nextTick()
    ;(document.body.querySelector('.xf-color-picker__preset') as HTMLButtonElement).click()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['#cb5753'])
    wrapper.unmount()
  })
})

describe('XfRate', () => {
  it('sets the star value and clears when clicked again', async () => {
    const wrapper = mount(XfRate, { props: { modelValue: 0 } })
    await wrapper.findAll('.xf-rate__star')[2]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([3])
    await wrapper.setProps({ modelValue: 3 })
    await wrapper.findAll('.xf-rate__star')[2]!.trigger('click')
    expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([0])
  })
})

describe('XfTransfer', () => {
  it('moves a checked item to the right', async () => {
    const wrapper = mount(XfTransfer, {
      props: {
        modelValue: [],
        data: [
          { key: 'a', label: '甲' },
          { key: 'b', label: '乙', disabled: true },
        ],
      },
    })
    await wrapper.findAll('.xf-transfer__item')[0]!.trigger('click')
    await wrapper.find('[aria-label="移到右侧"]').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['a']])
  })
})

describe('XfUpload', () => {
  it('adds a local file and removes it', async () => {
    const model = ref<unknown[]>([])
    const Host = defineComponent({
      components: { XfUpload },
      setup() {
        return { model }
      },
      template: '<xf-upload v-model="model" />',
    })
    const wrapper = mount(Host)
    const input = wrapper.find('input[type="file"]')
    const file = new File(['hello'], 'note.txt', { type: 'text/plain' })
    Object.defineProperty(input.element, 'files', { value: [file], configurable: true })
    await input.trigger('change')
    await nextTick()
    expect(model.value).toMatchObject([{ name: 'note.txt', status: 'done' }])
    await wrapper.find('[aria-label="移除"]').trigger('click')
    expect(model.value).toEqual([])
  })
})
