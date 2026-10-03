import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import XfSplitter from './Splitter.vue'
import XfSplitterPanel from './SplitterPanel.vue'
import { parseSplitterSize, redistribute } from './splitter'

describe('splitter helpers', () => {
  it('parses percent and number sizes', () => {
    expect(parseSplitterSize(0.4, 200)).toBe(80)
    expect(parseSplitterSize(120, 200)).toBe(120)
    expect(parseSplitterSize('30%', 200)).toBe(60)
    expect(parseSplitterSize('80px', 200)).toBe(80)
  })

  it('moves delta between adjacent panes and respects min', () => {
    expect(redistribute([80, 120], 0, 20, [40, 40], [200, 200])).toEqual([100, 100])
    expect(redistribute([80, 120], 0, 100, [40, 80], [200, 200])).toEqual([120, 80])
    expect(redistribute([80, 120], 0, -50, [50, 40], [200, 200])).toEqual([50, 150])
  })
})

describe('XfSplitter', () => {
  function mountSplitter() {
    const Comp = defineComponent({
      setup() {
        return () =>
          h(XfSplitter, { style: 'width: 400px; height: 200px' }, () => [
            h(XfSplitterPanel, { defaultSize: 160, min: 80 }, () => 'left'),
            h(XfSplitterPanel, () => 'right'),
          ])
      },
    })
    return mount(Comp, { attachTo: document.body })
  }

  it('renders panels and a resize bar', async () => {
    const wrapper = mountSplitter()
    await nextTick()
    expect(wrapper.findAll('.xf-splitter-panel')).toHaveLength(2)
    expect(wrapper.find('.xf-splitter-panel__bar').exists()).toBe(true)
    expect(wrapper.text()).toContain('left')
    expect(wrapper.text()).toContain('right')
    wrapper.unmount()
  })

  it('uses vertical layout', () => {
    const wrapper = mount(XfSplitter, { props: { layout: 'vertical' } })
    expect(wrapper.classes()).toContain('xf-splitter--vertical')
  })
})
