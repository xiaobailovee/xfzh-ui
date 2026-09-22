import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import XfCol from './Col.vue'
import XfRow from './Row.vue'
import { mapAlign, mapJustify, normalizeGutter, parseFlex, resolveByBreakpoint, resolveColSize } from './grid'

describe('grid helpers', () => {
  it('normalizes gutter pairs', () => {
    expect(normalizeGutter(16)).toEqual([16, 0])
    expect(normalizeGutter([12, 8])).toEqual([12, 8])
  })

  it('parses flex shorthands', () => {
    expect(parseFlex(2)).toBe('2 2 auto')
    expect(parseFlex('auto')).toBe('1 1 auto')
    expect(parseFlex('120px')).toBe('0 0 120px')
  })

  it('maps alignment names', () => {
    expect(mapJustify('start')).toBe('flex-start')
    expect(mapAlign('middle')).toBe('center')
    expect(mapAlign('stretch')).toBe('stretch')
  })

  it('resolves column size mobile-first', () => {
    const size = resolveColSize({ span: 24, md: 12, xl: { span: 8, offset: 2 } }, 'lg')
    expect(size.span).toBe(12)
    expect(size.offset).toBeUndefined()
  })

  it('resolves breakpoint maps mobile-first', () => {
    expect(resolveByBreakpoint({ xs: 8, md: 16, xl: 24 }, 'sm', 0)).toBe(8)
    expect(resolveByBreakpoint({ xs: 8, md: 16, xl: 24 }, 'lg', 0)).toBe(16)
    expect(resolveByBreakpoint(12, 'xl', 0)).toBe(12)
  })
})

describe('XfRow / XfCol', () => {
  it('renders a 24-grid row and column', () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(XfRow, { gutter: 16, justify: 'center' }, () => [
            h(XfCol, { span: 12 }, () => 'half'),
          ])
      },
    })
    const wrapper = mount(Comp)
    const row = wrapper.get('.xf-row')
    const col = wrapper.get('.xf-col')
    expect(row.attributes('style')).toContain('--xf-row-gutter-x: 16px')
    expect(row.attributes('style')).toContain('justify-content: center')
    expect(col.attributes('style')).toContain('--xf-col-span: 12')
    expect(col.text()).toBe('half')
  })

  it('hides a column when span is 0', () => {
    const wrapper = mount(XfCol, { props: { span: 0 } })
    expect(wrapper.classes()).toContain('is-hidden')
  })

  it('applies flex fill and offset', () => {
    const wrapper = mount(XfCol, { props: { flex: 'auto', offset: 4 } })
    expect(wrapper.classes()).toContain('is-flex')
    expect(wrapper.attributes('style')).toContain('--xf-col-flex: 1 1 auto')
    expect(wrapper.attributes('style')).toContain('--xf-col-offset: 4')
  })

  it('uses custom column count from the row', () => {
    const Comp = defineComponent({
      setup() {
        return () => h(XfRow, { columns: 12 }, () => [h(XfCol, { span: 6 }, () => 'half')])
      },
    })
    const wrapper = mount(Comp)
    expect(wrapper.get('.xf-row').attributes('style')).toContain('--xf-row-columns: 12')
    expect(wrapper.get('.xf-col').attributes('style')).toContain('--xf-row-columns: 12')
  })

  it('can disable wrapping', () => {
    const wrapper = mount(XfRow, { props: { wrap: false } })
    expect(wrapper.classes()).toContain('is-nowrap')
  })
})
