import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h } from 'vue'
import XfFlex from './Flex.vue'
import XfFlexItem from './FlexItem.vue'
import { mapFlexAlign, mapFlexJustify, mapFlexWrap, normalizeFlexGap, resolveDirection } from './flex'

describe('flex helpers', () => {
  it('resolves direction from vertical first', () => {
    expect(resolveDirection({ vertical: true, direction: 'horizontal' })).toBe('vertical')
    expect(resolveDirection({ direction: 'vertical' })).toBe('vertical')
    expect(resolveDirection({})).toBe('horizontal')
  })

  it('maps alignment names', () => {
    expect(mapFlexJustify('start')).toBe('flex-start')
    expect(mapFlexJustify('space-between')).toBe('space-between')
    expect(mapFlexAlign('end')).toBe('flex-end')
    expect(mapFlexAlign('stretch')).toBe('stretch')
    expect(mapFlexWrap(true)).toBe('wrap')
    expect(mapFlexWrap('wrap-reverse')).toBe('wrap-reverse')
    expect(mapFlexWrap(false)).toBe('nowrap')
  })

  it('normalizes gap values', () => {
    expect(normalizeFlexGap(12)).toBe('12px')
    expect(normalizeFlexGap('1rem')).toBe('1rem')
    expect(normalizeFlexGap([8, 16])).toBe('8px 16px')
  })
})

describe('XfFlex / XfFlexItem', () => {
  it('renders a horizontal flex container', () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(XfFlex, { gap: 12, justify: 'center' }, () => [
            h(XfFlexItem, () => 'one'),
            h(XfFlexItem, { flex: 'auto' }, () => 'two'),
          ])
      },
    })
    const wrapper = mount(Comp)
    const root = wrapper.get('.xf-flex')
    expect(root.classes()).toContain('xf-flex--horizontal')
    expect(root.attributes('style')).toContain('--xf-flex-gap: 12px')
    expect(root.attributes('style')).toContain('justify-content: center')
    expect(wrapper.findAll('.xf-flex-item')).toHaveLength(2)
    expect(wrapper.get('.xf-flex-item.is-flex').attributes('style')).toContain('flex: 1 1 auto')
  })

  it('applies vertical modifier and wrap', () => {
    const wrapper = mount(XfFlex, { props: { vertical: true, wrap: true } })
    expect(wrapper.classes()).toContain('xf-flex--vertical')
    expect(wrapper.classes()).toContain('is-wrap')
    expect(wrapper.attributes('style')).toContain('flex-direction: column')
    expect(wrapper.attributes('style')).toContain('flex-wrap: wrap')
  })

  it('can render as inline-flex', () => {
    const wrapper = mount(XfFlex, { props: { inline: true } })
    expect(wrapper.classes()).toContain('is-inline')
  })
})
