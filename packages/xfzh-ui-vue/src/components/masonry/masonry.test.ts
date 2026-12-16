import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfMasonry from './Masonry.vue'
import {
  computeMasonryLayout,
  normalizeColumns,
  normalizeMasonryGutter,
  resolveResponsive,
  type XfMasonryHeightData,
} from './masonry'

describe('masonry helpers', () => {
  it('places each item in the shortest column', () => {
    const heights: XfMasonryHeightData[] = [
      ['a', 100],
      ['b', 60],
      ['c', 40],
      ['d', 80],
    ]
    const { positions, totalHeight } = computeMasonryLayout(heights, 2, 10)

    expect(positions.get('a')).toEqual({ column: 0, top: 0 })
    expect(positions.get('b')).toEqual({ column: 1, top: 0 })
    expect(positions.get('c')).toEqual({ column: 1, top: 70 })
    // column 0 head is 110 tall (100 + gutter), so d goes under a
    expect(positions.get('d')).toEqual({ column: 0, top: 110 })
    expect(totalHeight).toBe(190)
  })

  it('honours a forced column and clamps it to the column count', () => {
    const heights: XfMasonryHeightData[] = [
      ['a', 50, 5],
      ['b', 30, 0],
    ]
    const { positions } = computeMasonryLayout(heights, 2, 0)
    expect(positions.get('a')?.column).toBe(1)
    expect(positions.get('b')?.column).toBe(0)
  })

  it('returns zero height for an empty list', () => {
    const { positions, totalHeight } = computeMasonryLayout([], 3, 12)
    expect(positions.size).toBe(0)
    expect(totalHeight).toBe(0)
  })

  it('resolves responsive columns and gutters by breakpoint', () => {
    const columns = { xs: 1, md: 2, lg: 4 }
    expect(normalizeColumns(columns, 'xs')).toBe(1)
    expect(normalizeColumns(columns, 'sm')).toBe(1)
    expect(normalizeColumns(columns, 'md')).toBe(2)
    expect(normalizeColumns(columns, 'xxl')).toBe(4)
    expect(normalizeColumns(undefined, 'md')).toBe(3)
    expect(normalizeColumns(0, 'md')).toBe(1)
  })

  it('normalizes single, pair and responsive gutters', () => {
    expect(normalizeMasonryGutter(16, 'md')).toEqual([16, 16])
    expect(normalizeMasonryGutter([8, 12], 'md')).toEqual([8, 12])
    expect(normalizeMasonryGutter({ xs: 4, lg: 20 }, 'lg')).toEqual([20, 20])
    expect(normalizeMasonryGutter(undefined, 'md')).toEqual([0, 0])
  })

  it('falls back to the previous breakpoint for missing entries', () => {
    expect(resolveResponsive({ lg: 4 }, 'xxl', 3)).toBe(4)
    expect(resolveResponsive({ lg: 4 }, 'md', 3)).toBe(3)
  })
})

describe('XfMasonry', () => {
  it('renders items through itemRender and positions them absolutely', async () => {
    const wrapper = mount(XfMasonry, {
      props: {
        columns: 2,
        gutter: 10,
        items: [
          { key: 'a', height: 100, data: '甲' },
          { key: 'b', height: 50, data: '乙' },
          { key: 'c', height: 40, data: '丙' },
        ],
        itemRender: ({ data }: { data?: unknown }) => String(data),
      },
    })
    await nextTick()

    const items = wrapper.findAll('.xf-masonry__item')
    expect(items).toHaveLength(3)
    expect(items.map((item) => item.text())).toEqual(['甲', '乙', '丙'])
    expect(items[0].attributes('style')).toContain('top: 0px')
    expect(items[1].attributes('style')).toContain('top: 0px')
    // 丙 lands beneath 乙 (50 + 10 = 60) in the second column
    expect(items[2].attributes('style')).toContain('top: 60px')
    // The width must be wrapped in calc(), otherwise the browser drops the declaration.
    // jsdom normalizes the expression, so check for the wrapper and the parts.
    const style = items[0].attributes('style') ?? ''
    expect(style).toMatch(/width: calc\(/)
    expect(style).toContain('100% - 10px')
    expect(wrapper.element.getAttribute('style')).toContain('height: 100px')
  })

  it('renders the default slot as masonry items', async () => {
    const wrapper = mount(XfMasonry, {
      props: { columns: 2 },
      slots: { default: '<div class="cell">一</div><div class="cell">二</div>' },
      attachTo: document.body,
    })
    await nextTick()
    expect(wrapper.findAll('.cell')).toHaveLength(2)
    expect(wrapper.findAll('.xf-masonry__item')).toHaveLength(2)
    wrapper.unmount()
  })

  it('reports the column of every item through layout-change', async () => {
    const wrapper = mount(XfMasonry, {
      props: {
        columns: 2,
        items: [
          { key: 'a', height: 100 },
          { key: 'b', height: 20 },
          { key: 'c', height: 30 },
        ],
      },
      slots: { default: '<span />' },
    })
    await nextTick()
    await wrapper.vm.$nextTick()
    const payload = wrapper.emitted('layout-change')?.at(-1)?.[0]
    expect(payload).toEqual([
      { key: 'a', column: 0 },
      { key: 'b', column: 1 },
      { key: 'c', column: 1 },
    ])
  })
})
