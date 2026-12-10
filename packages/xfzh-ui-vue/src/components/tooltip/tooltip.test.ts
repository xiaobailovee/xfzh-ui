import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import XfTooltip from './Tooltip.vue'

const mountTooltip = (props: Record<string, unknown> = {}, slots = {}) =>
  mount(XfTooltip, {
    props: { content: '提示文字', delay: 0, ...props },
    slots: { default: '<button>悬停</button>', ...slots },
    attachTo: document.body,
  })

const popper = () => document.body.querySelector('.xf-tooltip__popper') as HTMLElement | null

/** Showing is delayed by a timer, so wait out the delay before asserting. */
const settle = async () => {
  await new Promise((resolve) => setTimeout(resolve, 10))
  await nextTick()
}

describe('XfTooltip', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('wraps the trigger content', () => {
    const wrapper = mountTooltip()
    expect(wrapper.text()).toBe('悬停')
    expect(wrapper.classes()).toContain('xf-tooltip')
  })

  it('shows the content on mouse enter and hides on leave', async () => {
    const wrapper = mountTooltip()
    expect(popper()).toBeNull()

    await wrapper.trigger('mouseenter')
    await settle()
    expect(popper()?.textContent).toBe('提示文字')
    expect(popper()?.getAttribute('role')).toBe('tooltip')

    await wrapper.trigger('mouseleave')
    await nextTick()
    expect(popper()).toBeNull()
  })

  it('also shows on keyboard focus', async () => {
    const wrapper = mountTooltip()
    await wrapper.trigger('focusin')
    await settle()
    expect(popper()).not.toBeNull()

    await wrapper.trigger('focusout')
    await nextTick()
    expect(popper()).toBeNull()
  })

  it('lets the content slot replace the prop', async () => {
    const wrapper = mountTooltip({}, { content: '<b>富文本提示</b>' })
    await wrapper.trigger('mouseenter')
    await settle()
    expect(popper()?.querySelector('b')?.textContent).toBe('富文本提示')
  })

  it('waits for the delay before appearing', async () => {
    vi.useFakeTimers()
    try {
      const wrapper = mountTooltip({ delay: 300 })
      await wrapper.trigger('mouseenter')
      vi.advanceTimersByTime(200)
      expect(document.body.querySelector('.xf-tooltip__popper')).toBeNull()
      vi.advanceTimersByTime(150)
      await nextTick()
      expect(document.body.querySelector('.xf-tooltip__popper')).not.toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  it('cancels a pending show when the pointer leaves first', async () => {
    vi.useFakeTimers()
    try {
      const wrapper = mountTooltip({ delay: 300 })
      await wrapper.trigger('mouseenter')
      vi.advanceTimersByTime(100)
      await wrapper.trigger('mouseleave')
      vi.advanceTimersByTime(500)
      await nextTick()
      expect(document.body.querySelector('.xf-tooltip__popper')).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  it('never shows when disabled', async () => {
    const wrapper = mountTooltip({ disabled: true })
    await wrapper.trigger('mouseenter')
    await settle()
    expect(popper()).toBeNull()
  })

  it('carries the placement modifier', async () => {
    const wrapper = mountTooltip({ placement: 'bottom' })
    await wrapper.trigger('mouseenter')
    await settle()
    expect(popper()?.classList.contains('xf-tooltip--bottom')).toBe(true)
  })

  it('positions the popper with a z-index', async () => {
    const wrapper = mountTooltip()
    await wrapper.trigger('mouseenter')
    await settle()
    const style = popper()!.getAttribute('style') ?? ''
    expect(style).toContain('top:')
    expect(style).toContain('left:')
    expect(style).toContain('z-index')
  })
})
