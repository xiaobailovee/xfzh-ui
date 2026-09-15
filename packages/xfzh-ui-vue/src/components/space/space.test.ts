import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import XfSpace from './Space.vue'
import { defineComponent, h } from 'vue'

describe('XfSpace', () => {
  it('renders children as items', () => {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(XfSpace, {}, { default: () => [h('span', 'a'), h('span', 'b')] })
      },
    })
    const wrapper = mount(Comp)
    expect(wrapper.findAll('.xf-space__item')).toHaveLength(2)
  })

  it('applies vertical modifier', () => {
    const wrapper = mount(XfSpace, { props: { direction: 'vertical' } })
    expect(wrapper.classes()).toContain('xf-space--vertical')
  })
})
