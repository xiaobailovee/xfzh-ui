import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it } from 'vitest'
import XfPopover from './Popover.vue'

describe('XfPopover', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('opens on click, closes on outside pointerdown', async () => {
    const wrapper = mount(XfPopover, {
      props: { content: '气泡内容' },
      slots: { default: '<button>触发</button>' },
      attachTo: document.body,
    })
    await wrapper.get('.xf-popover').trigger('click')
    expect(document.body.querySelector('.xf-popover__popper')?.textContent).toContain('气泡内容')
    expect(wrapper.emitted('show')).toHaveLength(1)
    document.body.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }))
    await nextTick()
    expect(document.body.querySelector('.xf-popover__popper')).toBeNull()
    expect(wrapper.emitted('hide')).toHaveLength(1)
    wrapper.unmount()
  })

  it('stays open when pressing inside the popper', async () => {
    const wrapper = mount(XfPopover, {
      slots: { default: '<button>触发</button>', content: '<div data-test="inner">富内容</div>' },
      attachTo: document.body,
    })
    await wrapper.get('.xf-popover').trigger('click')
    const popper = document.body.querySelector('.xf-popover__popper')!
    popper.querySelector('[data-test="inner"]')!.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }))
    await nextTick()
    expect(document.body.querySelector('.xf-popover__popper')).not.toBeNull()
    wrapper.unmount()
  })

  it('does not open when disabled', async () => {
    const wrapper = mount(XfPopover, {
      props: { content: 'x', disabled: true },
      slots: { default: '<button>触发</button>' },
      attachTo: document.body,
    })
    await wrapper.get('.xf-popover').trigger('click')
    expect(document.body.querySelector('.xf-popover__popper')).toBeNull()
    wrapper.unmount()
  })

  it('exposes close to the content slot', async () => {
    const wrapper = mount(XfPopover, {
      slots: {
        default: '<button>触发</button>',
        content: `<button data-test="close" @click="close()">关</button>`,
      },
      attachTo: document.body,
    })
    await wrapper.get('.xf-popover').trigger('click')
    const closer = document.body.querySelector<HTMLButtonElement>('[data-test="close"]')!
    closer.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }))
    closer.click()
    await nextTick()
    expect(document.body.querySelector('.xf-popover__popper')).toBeNull()
    wrapper.unmount()
  })
})
