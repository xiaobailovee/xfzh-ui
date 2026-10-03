import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfOverlay from './Overlay.vue'

describe('XfOverlay', () => {
  it('does not render when closed', () => {
    const wrapper = mount(XfOverlay, { attachTo: document.body })
    expect(document.body.querySelector('.xf-overlay')).toBeNull()
    wrapper.unmount()
  })

  it('renders mask and content when open', async () => {
    const wrapper = mount(XfOverlay, {
      props: { modelValue: true },
      slots: { default: '<p>内容</p>' },
      attachTo: document.body,
    })
    await nextTick()
    expect(document.body.querySelector('.xf-overlay__mask')).toBeTruthy()
    expect(document.body.querySelector('.xf-overlay__content')?.textContent).toContain('内容')
    wrapper.unmount()
  })

  it('emits update when mask is clicked', async () => {
    const wrapper = mount(XfOverlay, {
      props: { modelValue: true },
      attachTo: document.body,
    })
    await nextTick()
    document.body.querySelector('.xf-overlay__mask')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await nextTick()
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
    wrapper.unmount()
  })
})
