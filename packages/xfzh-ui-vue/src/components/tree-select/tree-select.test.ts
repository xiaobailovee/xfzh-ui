import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it } from 'vitest'
import XfTreeSelect from './TreeSelect.vue'

const data = [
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

const mountTree = (props: Record<string, unknown> = {}) =>
  mount(XfTreeSelect, { props: { data, ...props }, attachTo: document.body })

const panel = () => document.body.querySelector('.xf-tree-select__panel') as HTMLElement | null
const nodes = () => Array.from(panel()?.querySelectorAll('.xf-tree-select__node') ?? []) as HTMLElement[]
const nodeByText = (text: string) => nodes().find((node) => node.textContent?.includes(text))
/** Expanding is its own little button; clicking the label selects the node. */
const expandRow = (text: string) => {
  const row = nodeByText(text)!.closest('.xf-tree-select__row') as HTMLElement
  return row.querySelector('.xf-tree-select__expand') as HTMLButtonElement
}
const click = async (element: HTMLElement) => {
  element.click()
  await nextTick()
}
const open = async (wrapper: ReturnType<typeof mountTree>) => {
  await wrapper.get('.xf-tree-select__trigger').trigger('click')
  await nextTick()
}

describe('XfTreeSelect', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('shows the placeholder until something is picked', () => {
    expect(mountTree().get('.xf-tree-select__placeholder').text()).toBe('请选择')
  })

  it('renders the label of a single value', () => {
    expect(mountTree({ modelValue: 'hz' }).get('.xf-tree-select__value').text()).toBe('杭州')
  })

  it('joins the labels of a multiple value', () => {
    expect(mountTree({ modelValue: ['hz', 'nb'], multiple: true }).get('.xf-tree-select__value').text()).toBe('杭州、宁波')
  })

  it('falls back to the raw value when the node is gone', () => {
    expect(mountTree({ modelValue: 'missing' }).get('.xf-tree-select__value').text()).toBe('missing')
  })

  it('opens the tree and picks a single leaf', async () => {
    const wrapper = mountTree()
    await open(wrapper)
    expect(nodes().length).toBeGreaterThan(0)

    await click(expandRow('浙江'))
    await click(expandRow('杭州'))
    await click(nodeByText('西湖')!)

    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['xh'])
    expect(panel()).toBeNull()
  })

  it('expands a branch without committing it in single mode', async () => {
    const wrapper = mountTree()
    await open(wrapper)
    await click(expandRow('浙江'))
    expect(nodeByText('杭州')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('picks a branch itself in single mode', async () => {
    // A branch's own value is selectable, which is how a parent-only choice is expressed.
    const wrapper = mountTree()
    await open(wrapper)
    await click(nodeByText('浙江')!)
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['zj'])
    expect(panel()).toBeNull()
  })

  it('selects a whole subtree in multiple mode', async () => {
    const wrapper = mountTree({ multiple: true, modelValue: [] })
    await open(wrapper)
    await click(nodeByText('浙江')!)
    await nextTick()
    const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as string[]
    expect(new Set(emitted)).toEqual(new Set(['zj', 'hz', 'xh', 'yh', 'nb']))
    expect(panel()).not.toBeNull()
  })

  it('takes a whole selected subtree back out', async () => {
    const wrapper = mountTree({ multiple: true, modelValue: ['zj', 'hz', 'xh', 'yh', 'nb'] })
    await open(wrapper)
    await click(nodeByText('浙江')!)
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([])
  })

  it('only touches the node itself with checkStrictly', async () => {
    const wrapper = mountTree({ multiple: true, modelValue: [], checkStrictly: true })
    await open(wrapper)
    await click(nodeByText('浙江')!)
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.at(-1)?.[0]).toEqual(['zj'])
  })

  it('skips a disabled branch when selecting wholesale', async () => {
    const wrapper = mountTree({ multiple: true, modelValue: [] })
    await open(wrapper)
    await click(nodeByText('江苏')!)
    await nextTick()
    const emitted = wrapper.emitted('update:modelValue')?.at(-1)?.[0] as string[]
    expect(emitted).toContain('js')
    expect(emitted).toContain('nj')
    expect(emitted).not.toContain('sz')
  })

  it('never picks a disabled node', async () => {
    const wrapper = mountTree()
    await open(wrapper)
    await click(expandRow('江苏'))
    await click(nodeByText('苏州')!)
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('expands everything with defaultExpandAll', async () => {
    const wrapper = mountTree({ defaultExpandAll: true })
    await open(wrapper)
    expect(nodeByText('西湖')).toBeTruthy()
  })

  it('filters nodes while typing and picks from the flat list', async () => {
    const wrapper = mountTree({ filterable: true })
    const search = wrapper.get('.xf-tree-select__search')
    await search.trigger('click')
    await nextTick()
    await search.setValue('西湖')
    await nextTick()

    const rows = Array.from(panel()!.querySelectorAll('.xf-tree-select__node')) as HTMLElement[]
    expect(rows).toHaveLength(1)
    await click(rows[0])
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['xh'])
    expect(panel()).toBeNull()
  })

  it('says so when a filter matches nothing', async () => {
    const wrapper = mountTree({ filterable: true })
    const search = wrapper.get('.xf-tree-select__search')
    await search.trigger('click')
    await nextTick()
    await search.setValue('火星')
    await nextTick()
    expect(panel()!.querySelector('.xf-tree-select__empty')?.textContent).toContain('无匹配结果')
  })

  it('clears a single value to undefined', async () => {
    const wrapper = mountTree({ clearable: true, modelValue: 'hz' })
    await wrapper.get('.xf-tree-select__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([undefined])
    expect(wrapper.emitted('clear')).toHaveLength(1)
  })

  it('clears a multiple value to an empty array', async () => {
    const wrapper = mountTree({ clearable: true, multiple: true, modelValue: ['hz'] })
    await wrapper.get('.xf-tree-select__clear').trigger('click')
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([[]])
  })

  it('hides the clear icon when nothing is selected', () => {
    expect(mountTree({ clearable: true }).find('.xf-tree-select__clear').exists()).toBe(false)
    expect(mountTree({ clearable: true, multiple: true, modelValue: [] }).find('.xf-tree-select__clear').exists()).toBe(false)
  })

  it('does not open when disabled', async () => {
    const wrapper = mountTree({ disabled: true })
    await open(wrapper)
    expect(panel()).toBeNull()
    expect(wrapper.get('.xf-tree-select__trigger').attributes('aria-disabled')).toBe('true')
  })

  it('closes on Escape', async () => {
    const wrapper = mountTree()
    await open(wrapper)
    expect(panel()).not.toBeNull()
    await wrapper.get('.xf-tree-select__trigger').trigger('keydown', { key: 'Escape' })
    await nextTick()
    expect(panel()).toBeNull()
  })

  it('marks selected nodes', async () => {
    const wrapper = mountTree({ modelValue: 'zj', defaultExpandAll: true })
    await open(wrapper)
    expect(nodeByText('浙江')!.classList.contains('is-selected')).toBe(true)
  })

  it('applies status and size modifiers', () => {
    const wrapper = mountTree({ status: 'error', size: 'small' })
    expect(wrapper.classes()).toContain('is-error')
    expect(wrapper.classes()).toContain('xf-tree-select--small')
  })
})
