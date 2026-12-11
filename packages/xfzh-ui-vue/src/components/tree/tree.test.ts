import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfTree from './Tree.vue'
import type { XfTreeNodeData } from './tree'

const DATA: XfTreeNodeData[] = [
  {
    key: 'a',
    label: '节点 A',
    children: [
      { key: 'a1', label: '子节点 A1' },
      { key: 'a2', label: '子节点 A2' },
    ],
  },
  {
    key: 'b',
    label: '节点 B',
    disabled: true,
    children: [{ key: 'b1', label: '子节点 B1' }],
  },
  { key: 'c', label: '节点 C' },
]

const mounted: Array<{ unmount: () => void }> = []

function mountTree(props: Record<string, unknown> = {}) {
  const wrapper = mount(XfTree, { props: { data: DATA, ...props }, attachTo: document.body })
  mounted.push(wrapper)
  return wrapper
}

function rows() {
  return Array.from(document.body.querySelectorAll<HTMLElement>('.xf-tree__row'))
}

function rowByLabel(label: string) {
  const row = rows().find((item) => item.querySelector('.xf-tree__label')?.textContent?.trim() === label)
  if (!row) throw new Error(`node not found: ${label}`)
  return row
}

function arrowOf(label: string) {
  return rowByLabel(label).querySelector<HTMLButtonElement>('.xf-tree__arrow')!
}

function openGroups() {
  return document.body.querySelectorAll('.xf-tree__group.is-open').length
}

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount())
})

describe('XfTree', () => {
  it('renders all nodes with groups collapsed by default', () => {
    mountTree()
    expect(rows()).toHaveLength(6)
    expect(openGroups()).toBe(0)
    expect(rowByLabel('节点 A').getAttribute('aria-expanded')).toBe('false')
    expect(rowByLabel('节点 C').getAttribute('aria-expanded')).toBeNull()
  })

  it('expands a node on arrow click and collapses again', async () => {
    const wrapper = mountTree()
    arrowOf('节点 A').click()
    await nextTick()
    expect(openGroups()).toBe(1)
    expect(rowByLabel('节点 A').getAttribute('aria-expanded')).toBe('true')
    expect(wrapper.emitted('expand')?.[0]?.[0]).toEqual(['a'])
    arrowOf('节点 A').click()
    await nextTick()
    expect(openGroups()).toBe(0)
  })

  it('selects a node and emits update:selectedKey', async () => {
    const wrapper = mountTree({ selectable: true })
    rowByLabel('节点 C').click()
    await nextTick()
    expect(rowByLabel('节点 C').classList.contains('is-selected')).toBe(true)
    expect(wrapper.emitted('update:selectedKey')?.[0]).toEqual(['c'])
    expect(wrapper.emitted('select')?.[0]?.[0]).toMatchObject({ key: 'c' })
  })

  it('clears the selection when the selected node is clicked again', async () => {
    const wrapper = mountTree({ selectable: true })
    rowByLabel('节点 C').click()
    await nextTick()
    rowByLabel('节点 C').click()
    await nextTick()
    expect(rowByLabel('节点 C').classList.contains('is-selected')).toBe(false)
    expect(wrapper.emitted('update:selectedKey')?.[1]).toEqual([undefined])
    // `select` reports the act of selecting; clearing is not a selection.
    expect(wrapper.emitted('select')).toHaveLength(1)
  })

  it('keeps disabled nodes unselectable but expandable', async () => {
    const wrapper = mountTree()
    rowByLabel('节点 B').click()
    await nextTick()
    expect(rowByLabel('节点 B').classList.contains('is-selected')).toBe(false)
    expect(wrapper.emitted('select')).toBeFalsy()

    arrowOf('节点 B').click()
    await nextTick()
    expect(openGroups()).toBe(1)
    expect(rowByLabel('节点 B').getAttribute('aria-expanded')).toBe('true')
  })

  it('expands all groups with defaultExpandAll', () => {
    mountTree({ defaultExpandAll: true })
    expect(openGroups()).toBe(2)
    expect(rowByLabel('节点 A').getAttribute('aria-expanded')).toBe('true')
    expect(rowByLabel('节点 B').getAttribute('aria-expanded')).toBe('true')
  })

  it('supports deep nesting with defaultExpandAll', () => {
    const deep: XfTreeNodeData[] = [
      {
        key: 'root',
        label: '根',
        children: [
          { key: 'mid', label: '中层', children: [{ key: 'leaf', label: '叶子' }] },
        ],
      },
    ]
    mount(XfTree, { props: { data: deep, defaultExpandAll: true }, attachTo: document.body })
    const labels = rows().map((row) => row.querySelector('.xf-tree__label')?.textContent?.trim())
    expect(labels).toEqual(['根', '中层', '叶子'])
    expect(openGroups()).toBe(2)
  })

  it('ignores selection when selectable is false', async () => {
    const wrapper = mountTree({ selectable: false })
    rowByLabel('节点 A').click()
    await nextTick()
    expect(rowByLabel('节点 A').classList.contains('is-selected')).toBe(false)
    expect(wrapper.emitted('update:selectedKey')).toBeFalsy()
  })
})
