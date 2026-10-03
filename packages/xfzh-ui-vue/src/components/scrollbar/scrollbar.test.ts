import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfScrollbar from './Scrollbar.vue'
import { scrollFromThumb, thumbOffset, thumbSize } from './scrollbar'

describe('scrollbar helpers', () => {
  it('computes thumb geometry', () => {
    expect(thumbSize(200, 200, 400, 20)).toBe(100)
    expect(thumbSize(200, 200, 1000, 80)).toBe(80)
    expect(thumbOffset(200, 100, 200, 400, 100)).toBe(50)
    expect(scrollFromThumb(200, 100, 200, 400, 50)).toBe(100)
  })
})

describe('XfScrollbar', () => {
  it('renders a wrap and view', () => {
    const wrapper = mount(XfScrollbar, { slots: { default: '内容' }, props: { height: 120 } })
    expect(wrapper.find('.xf-scrollbar__wrap').exists()).toBe(true)
    expect(wrapper.find('.xf-scrollbar__view').text()).toBe('内容')
    expect((wrapper.find('.xf-scrollbar__wrap').element as HTMLElement).style.height).toBe('120px')
  })

  it('exposes scroll helpers', async () => {
    const wrapper = mount(XfScrollbar, { slots: { default: '内容' } })
    await nextTick()
    wrapper.vm.setScrollTop(24)
    wrapper.vm.setScrollLeft(8)
    expect(wrapper.vm.wrapRef?.scrollTop).toBe(24)
    expect(wrapper.vm.wrapRef?.scrollLeft).toBe(8)
  })

  it('keeps native scrollbars when native is true', () => {
    const wrapper = mount(XfScrollbar, { props: { native: true } })
    expect(wrapper.classes()).toContain('is-native')
    expect(wrapper.find('.xf-scrollbar__bar').exists()).toBe(false)
  })
})
