import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XSpace from './Space.vue'
import { defineComponent, h } from 'vue'

describe('XSpace', () => {
  it('renders children as items', () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(XSpace, {}, { default: () => [h('span', 'a'), h('span', 'b')] })
      },
    })
    const wrapper = mount(Comp)
    expect(wrapper.findAll('.x-space__item')).toHaveLength(2)
  })

  it('applies vertical modifier', () => {
    const wrapper = mount(XSpace, { props: { direction: 'vertical' } })
    expect(wrapper.classes()).toContain('x-space--vertical')
  })
})
