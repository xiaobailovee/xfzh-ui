import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import XfBackTop from './BackTop.vue'

describe('XfBackTop', () => {
  it('shows when visibilityHeight is 0', async () => {
    const wrapper = mount(XfBackTop, { props: { visibilityHeight: 0 } })
    await nextTick()
    expect(wrapper.find('button').exists()).toBe(true)
  })

  it('emits click and scrolls to top', async () => {
    const scrollTo = vi.fn()
    window.scrollTo = scrollTo
    const wrapper = mount(XfBackTop, { props: { visibilityHeight: 0 } })
    await nextTick()
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('click')).toHaveLength(1)
    expect(scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
  })
})
