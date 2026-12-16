import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import XfFloatButton from './FloatButton.vue'
import XfFloatButtonGroup from './FloatButtonGroup.vue'

const mounted: Array<{ unmount: () => void }> = []

function track<T extends { unmount: () => void }>(wrapper: T): T {
  mounted.push(wrapper)
  return wrapper
}

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount())
})

describe('XfFloatButton', () => {
  it('renders a fixed button with default type and shape', () => {
    const wrapper = track(mount(XfFloatButton, { props: { icon: 'plus' } }))
    const button = wrapper.get('button')
    expect(button.classes()).toContain('xf-float-button')
    expect(button.classes()).toContain('xf-float-button--default')
    expect(button.classes()).toContain('xf-float-button--circle')
    expect(button.classes()).toContain('is-fixed')
    expect(button.attributes('aria-label')).toBe('悬浮按钮')
  })

  it('renders an anchor when href is given', () => {
    const wrapper = track(mount(XfFloatButton, { props: { href: '/guide' } }))
    const anchor = wrapper.get('a')
    expect(anchor.attributes('href')).toBe('/guide')
    expect(wrapper.find('button').exists()).toBe(false)
  })

  it('emits click and blocks it while disabled', async () => {
    const enabled = track(mount(XfFloatButton))
    await enabled.get('button').trigger('click')
    expect(enabled.emitted('click')).toHaveLength(1)

    const disabled = track(mount(XfFloatButton, { props: { disabled: true } }))
    await disabled.get('button').trigger('click')
    expect(disabled.emitted('click')).toBeUndefined()
  })

  it('shows a badge value and a description', () => {
    const wrapper = track(
      mount(XfFloatButton, {
        props: { badge: { value: 5 }, description: '帮助' },
        slots: { icon: '<i class="my-icon" />' },
      }),
    )
    expect(wrapper.get('.xf-badge__sup').text()).toBe('5')
    expect(wrapper.get('.xf-float-button__description').text()).toBe('帮助')
    expect(wrapper.find('.my-icon').exists()).toBe(true)
  })

  it('does not render an empty badge when no badge props are given', () => {
    const wrapper = track(mount(XfFloatButton))
    expect(wrapper.find('.xf-badge__sup').exists()).toBe(false)
  })

  it('supports inline mode without fixed positioning', () => {
    const wrapper = track(mount(XfFloatButton, { props: { inline: true } }))
    expect(wrapper.get('button').classes()).not.toContain('is-fixed')
  })

  it('shows the tooltip on hover after the delay', async () => {
    vi.useFakeTimers()
    const wrapper = track(
      mount(XfFloatButton, { props: { tooltip: '新建' }, attachTo: document.body }),
    )
    await wrapper.get('button').trigger('mouseenter')
    expect(document.querySelector('.xf-float-button__tooltip')).toBeNull()
    await vi.advanceTimersByTimeAsync(100)
    await nextTick()
    expect(document.querySelector('.xf-float-button__tooltip')?.textContent).toBe('新建')
    await wrapper.get('button').trigger('mouseleave')
    expect(document.querySelector('.xf-float-button__tooltip')).toBeNull()
    vi.useRealTimers()
  })
})

describe('XfFloatButtonGroup', () => {
  const slot = '<button class="child">动作</button>'

  it('renders children directly when there is no trigger', async () => {
    const wrapper = track(mount(XfFloatButtonGroup, { slots: { default: slot } }))
    expect(wrapper.find('.child').exists()).toBe(true)
    expect(wrapper.findAll('.xf-float-button')).toHaveLength(0)
    expect(wrapper.classes()).toContain('xf-float-button-group')
  })

  it('opens and closes on click trigger, and closes on outside click', async () => {
    const wrapper = track(
      mount(XfFloatButtonGroup, {
        props: { trigger: 'click' },
        slots: { default: slot },
        attachTo: document.body,
      }),
    )
    const trigger = wrapper.get('.xf-float-button')
    const wrap = wrapper.get('.xf-float-button-group__wrap')

    expect(wrap.isVisible()).toBe(false)
    await trigger.trigger('click')
    await nextTick()
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([true])
    expect(wrap.isVisible()).toBe(true)

    document.body.click()
    await nextTick()
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
  })

  it('opens on hover when trigger is hover', async () => {
    const wrapper = track(
      mount(XfFloatButtonGroup, {
        props: { trigger: 'hover' },
        slots: { default: slot },
      }),
    )
    await wrapper.trigger('mouseenter')
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([true])
    expect(wrapper.emitted('open-change')?.at(-1)).toEqual([true])
    await wrapper.trigger('mouseleave')
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
  })

  it('respects a controlled open prop', async () => {
    const wrapper = track(
      mount(XfFloatButtonGroup, {
        props: { trigger: 'click', open: true },
        slots: { default: slot },
      }),
    )
    expect(wrapper.get('.xf-float-button-group__wrap').isVisible()).toBe(true)
    await wrapper.get('.xf-float-button').trigger('click')
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
    // The prop is still true, so the wrapper stays visible.
    expect(wrapper.get('.xf-float-button-group__wrap').isVisible()).toBe(true)
  })

  it('passes the group shape to child buttons and flips placement', () => {
    const wrapper = track(
      mount(XfFloatButtonGroup, {
        props: { shape: 'square', placement: 'bottom', trigger: 'click' },
        slots: { default: '<xf-float-button class="inner" />' },
        global: { components: { XfFloatButton } },
      }),
    )
    expect(wrapper.classes()).toContain('is-placement-bottom')
    expect(wrapper.get('.inner').classes()).toContain('xf-float-button--square')
  })
})
