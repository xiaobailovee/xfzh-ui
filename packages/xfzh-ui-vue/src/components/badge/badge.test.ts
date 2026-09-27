import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import XfBadge from './Badge.vue'

describe('XfBadge', () => {
  it('wraps a slot and shows the value', () => {
    const wrapper = mount(XfBadge, { props: { value: 5 }, slots: { default: '<button>消息</button>' } })
    expect(wrapper.get('.xf-badge__sup').text()).toBe('5')
    expect(wrapper.text()).toContain('消息')
  })

  it('caps the value with max', () => {
    const wrapper = mount(XfBadge, { props: { value: 120, max: 99 }, slots: { default: '<button>x</button>' } })
    expect(wrapper.get('.xf-badge__sup').text()).toBe('99+')
  })

  it('renders a dot without content', () => {
    const wrapper = mount(XfBadge, { props: { dot: true }, slots: { default: '<button>x</button>' } })
    expect(wrapper.get('.xf-badge__sup').classes()).toContain('is-dot')
    expect(wrapper.get('.xf-badge__sup').text()).toBe('')
  })

  it('hides the sup when hidden', () => {
    const wrapper = mount(XfBadge, { props: { value: 5, hidden: true }, slots: { default: '<button>x</button>' } })
    expect(wrapper.find('.xf-badge__sup').exists()).toBe(false)
  })

  it('stands alone without a slot and supports type and offset', () => {
    const wrapper = mount(XfBadge, { props: { value: '新', type: 'primary', offset: [2, 4] as [number, number] } })
    const sup = wrapper.get('.xf-badge__sup')
    expect(sup.classes()).toContain('xf-badge__sup--standalone')
    expect(sup.classes()).toContain('xf-badge--primary')
    expect(sup.attributes('style')).toContain('top: -4px')
  })

  it('renders nothing when there is no value and no dot', () => {
    const wrapper = mount(XfBadge)
    expect(wrapper.find('.xf-badge__sup').exists()).toBe(false)
  })

  it('marks as read after dragging beyond the detach distance', async () => {
    vi.useFakeTimers()
    const wrapper = mount(XfBadge, {
      props: { value: 5, draggable: true },
      slots: { default: '<button>x</button>' },
      attachTo: document.body,
    })
    await wrapper.get('.xf-badge__sup').trigger('pointerdown', { clientX: 0, clientY: 0, button: 0, pointerType: 'mouse' })
    expect(document.querySelector('.xf-badge__floating')).toBeTruthy()
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 80, clientY: 0 }))
    await nextTick()
    window.dispatchEvent(new MouseEvent('pointerup'))
    await nextTick()
    expect(wrapper.emitted('read')).toBeUndefined()
    await vi.runAllTimers()
    expect(wrapper.emitted('read')).toHaveLength(1)
    expect(document.querySelector('.xf-badge__floating')).toBeNull()
    wrapper.unmount()
    vi.useRealTimers()
  })

  it('springs back and stays unread when released near the anchor', async () => {
    vi.useFakeTimers()
    const wrapper = mount(XfBadge, {
      props: { value: 5, draggable: true },
      slots: { default: '<button>x</button>' },
      attachTo: document.body,
    })
    await wrapper.get('.xf-badge__sup').trigger('pointerdown', { clientX: 0, clientY: 0, button: 0, pointerType: 'mouse' })
    window.dispatchEvent(new MouseEvent('pointermove', { clientX: 20, clientY: 10 }))
    await nextTick()
    window.dispatchEvent(new MouseEvent('pointerup'))
    await nextTick()
    await vi.runAllTimers()
    expect(wrapper.emitted('read')).toBeUndefined()
    expect(document.querySelector('.xf-badge__floating')).toBeNull()
    wrapper.unmount()
    vi.useRealTimers()
  })

  it('does not drag without the draggable prop', async () => {
    const wrapper = mount(XfBadge, { props: { value: 5 }, slots: { default: '<button>x</button>' } })
    await wrapper.get('.xf-badge__sup').trigger('pointerdown', { clientX: 0, clientY: 0, button: 0, pointerType: 'mouse' })
    expect(document.querySelector('.xf-badge__floating')).toBeNull()
    wrapper.unmount()
  })
})
