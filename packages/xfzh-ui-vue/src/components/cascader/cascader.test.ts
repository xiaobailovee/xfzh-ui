import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it } from 'vitest'
import XfCascader from './Cascader.vue'

const options = [
  {
    label: '浙江',
    value: 'zj',
    children: [
      {
        label: '杭州',
        value: 'hz',
        children: [
          { label: '西湖', value: 'xh' },
          { label: '余杭', value: 'yh' },
        ],
      },
      { label: '宁波', value: 'nb' },
    ],
  },
  {
    label: '江苏',
    value: 'js',
    children: [
      { label: '南京', value: 'nj' },
      { label: '苏州', value: 'sz', disabled: true },
    ],
  },
]

const mountCascader = (props: Record<string, unknown> = {}) =>
  mount(XfCascader, { props: { options, ...props }, attachTo: document.body })

const panel = () => document.body.querySelector('.xf-cascader__panel') as HTMLElement | null
const columns = () => Array.from(panel()!.querySelectorAll('.xf-cascader__column'))
const columnButtons = (index: number) => Array.from(columns()[index].querySelectorAll('.xf-cascader__option')) as HTMLElement[]
const click = async (element: HTMLElement) => {
  element.click()
  await nextTick()
}

describe('XfCascader', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('shows the placeholder until a path is chosen', () => {
    const wrapper = mountCascader()
    expect(wrapper.get('.xf-cascader__placeholder').text()).toBe('请选择')
  })

  it('renders the joined labels of the current path', () => {
    const wrapper = mountCascader({ modelValue: ['zj', 'hz', 'xh'] })
    expect(wrapper.get('.xf-cascader__value').text()).toBe('浙江 / 杭州 / 西湖')
  })

  it('shows only the deepest level when showAllLevels is off', () => {
    const wrapper = mountCascader({ modelValue: ['zj', 'hz', 'xh'], showAllLevels: false })
    expect(wrapper.get('.xf-cascader__value').text()).toBe('西湖')
  })

  it('honours a custom separator', () => {
    const wrapper = mountCascader({ modelValue: ['zj', 'hz'], separator: ' > ' })
    expect(wrapper.get('.xf-cascader__value').text()).toBe('浙江 > 杭州')
  })

  it('reveals a column per level as options are chosen', async () => {
    const wrapper = mountCascader()
    await wrapper.get('.xf-cascader__trigger').trigger('click')
    await nextTick()
    expect(columns()).toHaveLength(1)

    await click(columnButtons(0)[0])          // 浙江
    expect(columns()).toHaveLength(2)
    expect(panel()!.textContent).toContain('杭州')

    await click(columnButtons(1)[0])          // 杭州
    expect(columns()).toHaveLength(3)
  })

  it('only emits at a leaf, and then closes', async () => {
    const wrapper = mountCascader()
    await wrapper.get('.xf-cascader__trigger').trigger('click')
    await nextTick()

    await click(columnButtons(0)[0])          // 浙江 - has children, nothing committed
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()

    await click(columnButtons(1)[0])          // 杭州 - still has children
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()

    await click(columnButtons(2)[0])          // 西湖 - a leaf
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['zj', 'hz', 'xh']])
    const [, path] = wrapper.emitted('change')![0] as [Array<string>, Array<{ label: string }>]
    expect(path.map((option) => option.label)).toEqual(['浙江', '杭州', '西湖'])
    expect(panel()).toBeNull()
  })

  it('commits intermediate levels when changeOnSelect is on', async () => {
    const wrapper = mountCascader({ changeOnSelect: true })
    await wrapper.get('.xf-cascader__trigger').trigger('click')
    await nextTick()
    await click(columnButtons(0)[0])
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['zj']])
    expect(panel()).not.toBeNull()            // still open, more levels to pick
  })

  it('refuses a disabled leaf', async () => {
    const wrapper = mountCascader()
    await wrapper.get('.xf-cascader__trigger').trigger('click')
    await nextTick()
    await click(columnButtons(0)[1])          // 江苏
    const suzhou = columnButtons(1).find((button) => button.textContent?.includes('苏州'))!
    expect(suzhou.disabled).toBe(true)
    await click(suzhou)
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('filters whole paths while typing and picks one', async () => {
    const wrapper = mountCascader({ filterable: true })
    const search = wrapper.get('.xf-cascader__search')
    await search.trigger('click')             // the input opens the panel itself
    await nextTick()
    await search.setValue('西湖')
    await nextTick()

    const rows = Array.from(panel()!.querySelectorAll('.xf-cascader__suggest .xf-cascader__option')) as HTMLElement[]
    expect(rows).toHaveLength(1)
    expect(rows[0].textContent).toContain('浙江 / 杭州 / 西湖')

    await click(rows[0])
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([['zj', 'hz', 'xh']])
    expect(panel()).toBeNull()
  })

  it('says so when a filter matches nothing', async () => {
    const wrapper = mountCascader({ filterable: true })
    const search = wrapper.get('.xf-cascader__search')
    await search.trigger('click')
    await nextTick()
    await search.setValue('火星')
    await nextTick()
    expect(panel()!.querySelector('.xf-cascader__empty')?.textContent).toContain('无匹配结果')
  })

  it('does not offer a disabled path in the filter results', async () => {
    const wrapper = mountCascader({ filterable: true })
    const search = wrapper.get('.xf-cascader__search')
    await search.trigger('click')
    await nextTick()
    await search.setValue('苏州')
    await nextTick()
    const row = panel()!.querySelector('.xf-cascader__suggest .xf-cascader__option') as HTMLButtonElement
    expect(row.disabled).toBe(true)
    await click(row)
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('clears back to an empty path', async () => {
    const wrapper = mountCascader({ clearable: true, modelValue: ['zj', 'hz'] })
    await wrapper.get('.xf-cascader__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([[]])
    expect(wrapper.emitted('clear')).toHaveLength(1)
  })

  it('hides the clear icon when nothing is picked', () => {
    expect(mountCascader({ clearable: true }).find('.xf-cascader__clear').exists()).toBe(false)
  })

  it('does not open when disabled', async () => {
    const wrapper = mountCascader({ disabled: true })
    await wrapper.get('.xf-cascader__trigger').trigger('click')
    await nextTick()
    expect(panel()).toBeNull()
    expect(wrapper.get('.xf-cascader__trigger').attributes('aria-disabled')).toBe('true')
  })

  it('closes on Escape', async () => {
    const wrapper = mountCascader()
    await wrapper.get('.xf-cascader__trigger').trigger('click')
    await nextTick()
    expect(panel()).not.toBeNull()
    await wrapper.get('.xf-cascader__trigger').trigger('keydown', { key: 'Escape' })
    await nextTick()
    expect(panel()).toBeNull()
  })

  it('reopens on the current path', async () => {
    const wrapper = mountCascader({ modelValue: ['zj', 'hz'] })
    await wrapper.get('.xf-cascader__trigger').trigger('click')
    await nextTick()
    expect(columns()).toHaveLength(3)          // 浙江 → 杭州 → its children
  })

  it('marks the option that is already chosen', async () => {
    const wrapper = mountCascader({ modelValue: ['zj'] })
    await wrapper.get('.xf-cascader__trigger').trigger('click')
    await nextTick()
    expect(columnButtons(0)[0].classList.contains('is-active')).toBe(true)
  })

  it('applies status and size modifiers', () => {
    const wrapper = mountCascader({ status: 'error', size: 'large' })
    expect(wrapper.classes()).toContain('is-error')
    expect(wrapper.classes()).toContain('xf-cascader--large')
  })
})
