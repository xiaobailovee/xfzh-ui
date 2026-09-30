import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import XfDrawer from './Drawer.vue'
import { resetBodyScrollLock, resetModalStack } from '../modal/modal'

const mounted: Array<{ unmount: () => void }> = []

function mountDrawer(props: Record<string, unknown> = {}, slots?: Record<string, string>, realTransition = false) {
  const wrapper = mount(XfDrawer, {
    props: { modelValue: true, title: '侧栏', ...props },
    slots,
    attachTo: document.body,
    global: realTransition ? { stubs: { transition: false } } : undefined,
  })
  mounted.push(wrapper)
  return wrapper
}

function layer() {
  return document.body.querySelector('.xf-drawer') as HTMLElement | null
}

function panel() {
  return document.body.querySelector('.xf-drawer__panel') as HTMLElement | null
}

async function finishLeave() {
  await new Promise((resolve) => setTimeout(resolve, 80))
  await nextTick()
}

afterEach(() => {
  mounted.splice(0).forEach((wrapper) => wrapper.unmount())
  resetBodyScrollLock()
  resetModalStack()
  document.body.style.overflow = ''
  document.body.style.paddingRight = ''
})

describe('XfDrawer', () => {
  it('renders a right-side dialog without footer by default', () => {
    mountDrawer({}, { default: '正文' })
    const dialog = panel()
    expect(dialog).toBeTruthy()
    expect(dialog?.getAttribute('aria-modal')).toBe('true')
    expect(dialog?.textContent).toContain('侧栏')
    expect(dialog?.textContent).toContain('正文')
    expect(layer()?.classList.contains('xf-drawer--right')).toBe(true)
    expect(document.body.querySelector('.xf-drawer__footer')).toBeNull()
  })

  it('slides from the given placement and applies size', () => {
    mountDrawer({ placement: 'bottom', size: 280 })
    expect(layer()?.classList.contains('xf-drawer--bottom')).toBe(true)
    expect(layer()?.style.getPropertyValue('--xf-drawer-size').trim()).toBe('280px')
  })

  it('closes on mask click and keeps open when maskClosable is false', async () => {
    const wrapper = mountDrawer()
    document.body.querySelector('.xf-drawer__mask')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await nextTick()
    expect(wrapper.emitted('close')?.[0]).toEqual(['mask'])
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])

    const quiet = mountDrawer({ maskClosable: false })
    document.body.querySelector('.xf-drawer__mask')?.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await nextTick()
    expect(quiet.emitted('close')).toBeFalsy()
  })

  it('closes on escape and respects keyboard false', async () => {
    const wrapper = mountDrawer()
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await nextTick()
    expect(wrapper.emitted('close')?.[0]).toEqual(['esc'])

    const quiet = mountDrawer({ keyboard: false })
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await nextTick()
    expect(quiet.emitted('close')).toBeFalsy()
  })

  it('blocks closing when beforeClose returns false', async () => {
    const wrapper = mountDrawer({
      beforeClose: (reason: string) => reason !== 'close',
    })
    document.body.querySelector<HTMLButtonElement>('.xf-drawer__close')?.click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await nextTick()
    expect(wrapper.emitted('close')?.[0]).toEqual(['esc'])
  })

  it('renders the footer slot and locks body scroll', () => {
    mountDrawer({}, { footer: '<button class="foot-ok">确定</button>' })
    expect(document.body.querySelector('.xf-drawer__footer')?.textContent).toContain('确定')
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('keeps slot content unless destroyOnClose is set', async () => {
    const kept = mountDrawer({}, { default: '<input class="kept-field" />' }, true)
    await kept.setProps({ modelValue: false })
    await finishLeave()
    expect(document.body.querySelector<HTMLInputElement>('.kept-field')?.value).toBe('')
    expect(kept.emitted('closed')).toHaveLength(1)

    const removed = mountDrawer({ destroyOnClose: true }, { default: '<input class="gone-field" />' }, true)
    expect(document.body.querySelector('.gone-field')).toBeTruthy()
    await removed.setProps({ modelValue: false })
    await finishLeave()
    expect(document.body.querySelector('.gone-field')).toBeNull()
    expect(removed.emitted('closed')).toHaveLength(1)

    await removed.setProps({ modelValue: true })
    expect(document.body.querySelector('.gone-field')).toBeTruthy()
  })

  it('renders without header when header is false', () => {
    mountDrawer({ header: false })
    expect(document.body.querySelector('.xf-drawer__header')).toBeNull()
    expect(document.body.querySelector('.xf-drawer__close')).toBeNull()
  })
})
