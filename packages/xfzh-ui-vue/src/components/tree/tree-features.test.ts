import { mount } from '@vue/test-utils'
import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfTree from './Tree.vue'
import type { XfTreeNodeData } from './tree'

const treeScss = readFileSync('src/components/tree/tree.scss', 'utf8')
/** Declarations only — the comments above them mention the banned value. */
const treeRules = treeScss.replace(/\/\/[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '')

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

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount())
})

const rows = () => Array.from(document.body.querySelectorAll<HTMLElement>('.xf-tree__row'))

function rowByLabel(label: string) {
  const row = rows().find(
    (item) => item.querySelector('.xf-tree__label')?.textContent?.trim() === label,
  )
  if (!row) throw new Error(`node not found: ${label}`)
  return row
}

const arrowOf = (label: string) =>
  rowByLabel(label).querySelector<HTMLButtonElement>('.xf-tree__arrow')!

const checkboxOf = (label: string) =>
  rowByLabel(label).querySelector<HTMLElement>('.xf-tree__checkbox')!

const openGroupCount = () => document.body.querySelectorAll('.xf-tree__group.is-open').length

/** jsdom returns a zero-size rect; give an element a real one for hit-testing. */
function fakeRect(el: HTMLElement, top = 100, height = 40) {
  Object.defineProperty(el, 'getBoundingClientRect', {
    configurable: true,
    value: () => ({
      top,
      height,
      bottom: top + height,
      left: 0,
      right: 100,
      width: 100,
      x: 0,
      y: top,
    }),
  })
}

describe('XfTree selection modes', () => {
  it('keeps several nodes selected when multiple is on', async () => {
    const wrapper = mountTree({ multiple: true })
    rowByLabel('节点 A').click()
    rowByLabel('节点 C').click()
    await nextTick()
    expect(wrapper.emitted('update:selectedKeys')?.at(-1)?.[0]).toEqual(['a', 'c'])
    expect(rowByLabel('节点 A').classList.contains('is-selected')).toBe(true)
    expect(rowByLabel('节点 C').classList.contains('is-selected')).toBe(true)
  })

  it('removes one node from a multi-selection without clearing the rest', async () => {
    const wrapper = mountTree({ multiple: true })
    rowByLabel('节点 A').click()
    rowByLabel('节点 C').click()
    await nextTick()
    rowByLabel('节点 A').click()
    await nextTick()
    expect(wrapper.emitted('update:selectedKeys')?.at(-1)?.[0]).toEqual(['c'])
  })

  it('uses defaultSelectedKeys as the starting selection', async () => {
    mountTree({ defaultSelectedKeys: ['c'] })
    await nextTick()
    expect(rowByLabel('节点 C').classList.contains('is-selected')).toBe(true)
  })

  it('hands expansion to the parent when expandedKeys is controlled', async () => {
    const wrapper = mountTree({ expandedKeys: ['a'] })
    await nextTick()
    expect(openGroupCount()).toBe(1)

    arrowOf('节点 A').click()
    await nextTick()
    // The parent owns the state, so the tree only reports the requested change.
    expect(wrapper.emitted('update:expandedKeys')?.[0]?.[0]).toEqual([])
    expect(openGroupCount()).toBe(1)
  })
})

describe('XfTree checkable', () => {
  it('renders a checkbox per node and checks the whole subtree', async () => {
    const wrapper = mountTree({ checkable: true, defaultExpandAll: true })
    await nextTick()
    checkboxOf('节点 A').click()
    await nextTick()
    const keys = wrapper.emitted('update:checkedKeys')?.at(-1)?.[0] as string[]
    expect(keys).toEqual(expect.arrayContaining(['a', 'a1', 'a2']))
  })

  it('marks a parent half-checked when only some children are checked', async () => {
    mountTree({ checkable: true, defaultExpandAll: true })
    await nextTick()
    checkboxOf('子节点 A1').click()
    await nextTick()
    expect(checkboxOf('节点 A').classList.contains('is-indeterminate')).toBe(true)
    expect(checkboxOf('节点 A').getAttribute('aria-checked')).toBe('mixed')
  })

  it('checks the parent once every child is checked', async () => {
    const wrapper = mountTree({ checkable: true, defaultExpandAll: true })
    await nextTick()
    checkboxOf('子节点 A1').click()
    await nextTick()
    checkboxOf('子节点 A2').click()
    await nextTick()
    expect(wrapper.emitted('update:checkedKeys')?.at(-1)?.[0]).toContain('a')
    expect(checkboxOf('节点 A').classList.contains('is-checked')).toBe(true)
  })

  it('keeps parents and children independent under checkStrictly', async () => {
    const wrapper = mountTree({ checkable: true, checkStrictly: true, defaultExpandAll: true })
    await nextTick()
    checkboxOf('节点 A').click()
    await nextTick()
    expect(wrapper.emitted('update:checkedKeys')?.at(-1)?.[0]).toEqual(['a'])
  })

  it('ignores a disabled node checkbox', async () => {
    const wrapper = mountTree({ checkable: true, defaultExpandAll: true })
    await nextTick()
    checkboxOf('节点 B').click()
    await nextTick()
    expect(wrapper.emitted('update:checkedKeys')).toBeFalsy()
  })

  it('does not check a node whose disableCheckbox is set', async () => {
    const data: XfTreeNodeData[] = [{ key: 'x', label: '禁勾选', disableCheckbox: true }]
    const wrapper = mountTree({ data, checkable: true })
    await nextTick()
    checkboxOf('禁勾选').click()
    await nextTick()
    expect(wrapper.emitted('update:checkedKeys')).toBeFalsy()
  })
})

describe('XfTree filtering', () => {
  const filter = (query: string, node: XfTreeNodeData) => node.label.includes(query)

  it('keeps matches with their ancestors and descendants', async () => {
    mountTree({ filterTreeNode: filter, searchValue: 'A1' })
    await nextTick()
    const labels = rows().map((row) => row.querySelector('.xf-tree__label')?.textContent?.trim())
    expect(labels).toContain('子节点 A1')
    expect(labels).toContain('节点 A')
    expect(labels).not.toContain('节点 C')
  })

  it('opens ancestors so a match is reachable', async () => {
    mountTree({ filterTreeNode: filter, searchValue: 'A1' })
    await nextTick()
    expect(openGroupCount()).toBeGreaterThan(0)
  })

  it('shows every node when the query is empty', async () => {
    mountTree({ filterTreeNode: filter, searchValue: '' })
    await nextTick()
    expect(rows()).toHaveLength(6)
  })
})

describe('XfTree display options', () => {
  it('renders the node icon when showIcon is on', async () => {
    mountTree({ data: [{ key: 'i', label: '带图标', icon: 'file' }], showIcon: true })
    await nextTick()
    expect(document.body.querySelector('.xf-tree__icon')).not.toBeNull()
  })

  it('adds the line class when showLine is on', async () => {
    const wrapper = mountTree({ showLine: true })
    await nextTick()
    expect(wrapper.classes()).toContain('is-show-line')
  })

  it('exposes expandAll and collapseAll', async () => {
    const wrapper = mountTree()
    const api = wrapper.vm as unknown as { expandAll: () => void; collapseAll: () => void }
    api.expandAll()
    await nextTick()
    expect(openGroupCount()).toBeGreaterThan(0)
    api.collapseAll()
    await nextTick()
    expect(openGroupCount()).toBe(0)
  })

  it('renders node content through the default slot', async () => {
    mountTree()
    await nextTick()
    // The slot falls back to the label when the caller provides nothing.
    expect(rowByLabel('节点 C')).toBeTruthy()
  })
})

describe('XfTree loadData', () => {
  it('loads children once and does not refetch an already loaded node', async () => {
    const calls: string[] = []
    const data: XfTreeNodeData[] = [{ key: 'lazy', label: '懒加载', isLeaf: false }]
    mountTree({
      data,
      loadData: async (node: XfTreeNodeData) => {
        calls.push(String(node.key))
      },
    })
    await nextTick()

    arrowOf('懒加载').click()
    await nextTick()
    await new Promise((r) => setTimeout(r, 0))
    expect(calls).toEqual(['lazy'])

    // Collapse and expand again: the node is already loaded, so no second fetch.
    arrowOf('懒加载').click()
    await nextTick()
    arrowOf('懒加载').click()
    await nextTick()
    await new Promise((r) => setTimeout(r, 0))
    expect(calls).toEqual(['lazy'])
  })

  it('does not call loadData for a node that already has children', async () => {
    const calls: string[] = []
    mountTree({
      loadData: async (node: XfTreeNodeData) => {
        calls.push(String(node.key))
      },
    })
    await nextTick()
    arrowOf('节点 A').click()
    await nextTick()
    await new Promise((r) => setTimeout(r, 0))
    expect(calls).toEqual([])
  })
})

describe('XfTree drag and drop', () => {
  const dispatchOver = (target: HTMLElement, y: number) => {
    const event = new MouseEvent('dragover', { bubbles: true, clientY: y })
    Object.defineProperty(event, 'currentTarget', { value: target })
    target.dispatchEvent(event)
  }

  it('reports before, after and inside from the pointer position', async () => {
    const wrapper = mountTree({ draggable: true })
    await nextTick()
    const source = rowByLabel('节点 C')
    const target = rowByLabel('节点 A')
    fakeRect(target, 100, 40)

    const dropAt = async (y: number) => {
      source.dispatchEvent(new Event('dragstart', { bubbles: true }))
      await nextTick()
      dispatchOver(target, y)
      await nextTick()
      target.dispatchEvent(new MouseEvent('drop', { bubbles: true, clientY: y }))
      await nextTick()
      return (wrapper.emitted('drop')?.at(-1)?.[0] as { position: string }).position
    }

    expect(await dropAt(105)).toBe('before')
    expect(await dropAt(135)).toBe('after')
    expect(await dropAt(120)).toBe('inside')
  })

  it('refuses to drop a node onto its own descendant', async () => {
    const wrapper = mountTree({ draggable: true, defaultExpandAll: true })
    await nextTick()
    const parent = rowByLabel('节点 A')
    const child = rowByLabel('子节点 A1')
    fakeRect(child, 100, 40)

    parent.dispatchEvent(new Event('dragstart', { bubbles: true }))
    await nextTick()
    dispatchOver(child, 120)
    await nextTick()
    child.dispatchEvent(new MouseEvent('drop', { bubbles: true, clientY: 120 }))
    await nextTick()
    expect(wrapper.emitted('drop')).toBeFalsy()
  })
})

describe('XfTree virtual scrolling', () => {
  const many: XfTreeNodeData[] = Array.from({ length: 200 }, (_, i) => ({
    key: `n${i}`,
    label: `节点 ${i}`,
  }))

  it('renders only a window of rows when height is set', async () => {
    mountTree({ data: many, height: 200, itemHeight: 28 })
    await nextTick()
    const count = rows().length
    expect(count).toBeGreaterThan(0)
    expect(count).toBeLessThan(many.length)
  })

  it('windows over expanded children as well as the top level', async () => {
    const nested: XfTreeNodeData[] = Array.from({ length: 30 }, (_, i) => ({
      key: `p${i}`,
      label: `父级 ${i}`,
      children: [
        { key: `p${i}-a`, label: `子级 ${i}A` },
        { key: `p${i}-b`, label: `子级 ${i}B` },
      ],
    }))
    const wrapper = mountTree({ data: nested, height: 140, itemHeight: 28, defaultExpandAll: true })
    await nextTick()

    // 30 parents + 60 children minus the overscan rows around a 5-row viewport.
    const count = rows().length
    expect(count).toBeGreaterThan(0)
    expect(count).toBeLessThan(20)

    // Rows keep their nesting depth so the window can start mid-tree.
    const labels = rows().map((row) => row.querySelector('.xf-tree__label')?.textContent?.trim())
    expect(labels).toContain('父级 0')
    expect(labels).toContain('子级 0A')
    // Flattened rows are siblings in the window, not nested containers.
    expect(wrapper.findAll('.xf-tree__row .xf-tree__row')).toHaveLength(0)
    // Depth is preserved purely through the indent, so a child row is inset.
    const indent = (label: string) => parseFloat(rowByLabel(label).style.paddingLeft)
    expect(indent('子级 0A')).toBeGreaterThan(indent('父级 0'))
  })

  // jsdom has no layout engine, so the width cannot be measured here. Guard the
  // rule instead: `contain: strict` implies size containment, which detaches the
  // scroller from its contents and collapses its width to 0 — only the height is
  // set inline, so the whole list rendered blank.
  it('does not size-contain the scroll container', () => {
    expect(treeRules).not.toMatch(/contain:\s*strict/)
    expect(treeRules).toMatch(/&__virtual\s*\{[^}]*width:\s*100%/)
  })
})
