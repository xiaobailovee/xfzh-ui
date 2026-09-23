import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, nextTick, ref } from 'vue'
import XfModal from './Modal.vue'
import { resetBodyScrollLock, resetModalStack } from './modal'

const mounted: Array<{ unmount: () => void }> = []

function mountModal(
  props: Record<string, unknown> = {},
  slots?: Record<string, string>,
  realTransition = false,
) {
  const wrapper = mount(XfModal, {
    props: { modelValue: true, title: '札记', ...props },
    slots,
    attachTo: document.body,
    global: realTransition ? { stubs: { transition: false } } : undefined,
  })
  mounted.push(wrapper)
  return wrapper
}

function layer() {
  return document.body.querySelector('.xf-modal') as HTMLElement | null
}

function footerButtons() {
  return Array.from(document.body.querySelectorAll<HTMLButtonElement>('.xf-modal__footer .xf-button'))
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

describe('XfModal', () => {
  it('renders a dialog without footer buttons by default', () => {
    mountModal({}, { default: '正文' })
    const dialog = document.body.querySelector('[role="dialog"]')
    expect(dialog).toBeTruthy()
    expect(dialog?.getAttribute('aria-modal')).toBe('true')
    expect(dialog?.textContent).toContain('札记')
    expect(dialog?.textContent).toContain('正文')
    expect(document.body.querySelector('.xf-modal__footer')).toBeNull()
  })

  it('renders configurable cancel and ok buttons', async () => {
    const wrapper = mountModal({
      footer: true,
      cancelText: '留下',
      okText: '保存',
      footerAlign: 'center',
    })
    const buttons = footerButtons()
    expect(buttons.map((button) => button.textContent?.trim())).toEqual(['留下', '保存'])
    expect(buttons[0].classList.contains('is-dashed')).toBe(false)
    expect(buttons[0].classList.contains('is-round')).toBe(false)
    expect(buttons[0].classList.contains('is-text')).toBe(false)
    expect(buttons[1].classList.contains('xf-button--primary')).toBe(true)
    expect(buttons[1].classList.contains('is-dashed')).toBe(false)
    expect(buttons[1].classList.contains('is-round')).toBe(false)
    expect(document.body.querySelector('.xf-modal__footer')?.classList.contains('is-center')).toBe(true)

    buttons[1].click()
    await nextTick()
    expect(wrapper.emitted('ok')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual([false])
    expect(wrapper.emitted('close')?.[0]).toEqual(['ok'])
  })

  it('keeps the modal open when closeOnOk is false', async () => {
    const wrapper = mountModal({ footer: true, closeOnOk: false })
    footerButtons()[1].click()
    await nextTick()
    expect(wrapper.emitted('ok')).toHaveLength(1)
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()
  })

  it('renders custom actions and closes only when asked', async () => {
    const wrapper = mountModal({
      actions: [
        { key: 'later', label: '稍后' },
        { key: 'remove', label: '删除', type: 'danger', close: true },
      ],
    })
    const buttons = footerButtons()
    expect(buttons[1].classList.contains('xf-button--danger')).toBe(true)
    buttons[0].click()
    await nextTick()
    expect(wrapper.emitted('action')?.[0]?.[0]).toMatchObject({ key: 'later' })
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()

    buttons[1].click()
    await nextTick()
    expect(wrapper.emitted('close')?.[0]).toEqual(['remove'])
  })

  it('hides the footer slot when footer is false', () => {
    mountModal({ footer: false, actions: [{ key: 'ok', label: '确定' }] }, { footer: '<button class="slot-foot">自定义</button>' })
    expect(document.body.querySelector('.xf-modal__footer')).toBeNull()
  })

  it('closes from the mask, the close button and escape', async () => {
    const wrapper = mountModal()
    document.body.querySelector<HTMLElement>('.xf-modal__wrap')?.click()
    await nextTick()
    expect(wrapper.emitted('close')?.[0]).toEqual(['mask'])

    const quiet = mountModal({ maskClosable: false, keyboard: false })
    document.body.querySelectorAll<HTMLElement>('.xf-modal__wrap')[1]?.click()
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await nextTick()
    expect(quiet.emitted('update:modelValue')).toBeFalsy()

    document.body.querySelectorAll<HTMLButtonElement>('.xf-modal__close')[1]?.click()
    await nextTick()
    expect(quiet.emitted('close')?.[0]).toEqual(['close'])
  })

  it('blocks closing when beforeClose returns false', async () => {
    const wrapper = mountModal({
      beforeClose: (reason: string) => reason !== 'close',
    })
    document.body.querySelector<HTMLButtonElement>('.xf-modal__close')?.click()
    await nextTick()
    expect(wrapper.emitted('update:modelValue')).toBeFalsy()

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await nextTick()
    expect(wrapper.emitted('close')?.[0]).toEqual(['esc'])
  })

  it('locks and restores body scroll', async () => {
    const wrapper = mountModal()
    expect(document.body.style.overflow).toBe('hidden')
    await wrapper.setProps({ modelValue: false })
    expect(document.body.style.overflow).toBe('')
  })

  it('keeps slot content unless destroyOnClose is set', async () => {
    const kept = mountModal({}, { default: '<input class="kept-field" />' }, true)
    const field = document.body.querySelector<HTMLInputElement>('.kept-field')
    expect(field).toBeTruthy()
    field!.value = '草稿'
    await kept.setProps({ modelValue: false })
    await finishLeave()
    expect(document.body.querySelector<HTMLInputElement>('.kept-field')?.value).toBe('草稿')
    expect(kept.emitted('closed')).toHaveLength(1)

    const removed = mountModal({ destroyOnClose: true }, { default: '<input class="gone-field" />' }, true)
    const gone = document.body.querySelector<HTMLInputElement>('.gone-field')
    expect(gone).toBeTruthy()
    gone!.value = '临时'
    await removed.setProps({ modelValue: false })
    await finishLeave()
    expect(document.body.querySelector('.gone-field')).toBeNull()
    expect(removed.emitted('closed')).toHaveLength(1)

    await removed.setProps({ modelValue: true })
    const again = document.body.querySelector<HTMLInputElement>('.gone-field')
    expect(again).toBeTruthy()
    expect(again!.value).toBe('')
  })

  it('applies size, width, placement, fullscreen and mask color', () => {
    mountModal({
      size: 'lg',
      width: 640,
      align: 'top',
      maskColor: 'rgb(1 2 3 / 40%)',
    })
    const root = layer()
    expect(root?.classList.contains('xf-modal--lg')).toBe(true)
    expect(root?.classList.contains('is-top')).toBe(true)
    expect(root?.style.getPropertyValue('--xf-modal-mask').trim()).toBe('rgb(1 2 3 / 40%)')
    expect(document.body.querySelector<HTMLElement>('.xf-modal__panel')?.style.width).toBe('640px')

    mountModal({ fullscreen: true, mask: false, header: false })
    const layers = document.body.querySelectorAll('.xf-modal')
    expect(layers[1].classList.contains('is-fullscreen')).toBe(true)
    expect(layers[1].classList.contains('is-maskless')).toBe(true)
    expect(layers[1].querySelector('.xf-modal__header')).toBeNull()
    expect(layers[1].querySelector('.xf-modal__close--float')).toBeTruthy()
  })

  it('stacks nested modals and escape closes only the top one', async () => {
    const Host = defineComponent({
      components: { XfModal },
      setup() {
        const outer = ref(true)
        const inner = ref(true)
        return { outer, inner }
      },
      template: `
        <div>
          <xf-modal v-model="outer" title="外层">外层正文</xf-modal>
          <xf-modal v-model="inner" title="内层">内层正文</xf-modal>
        </div>
      `,
    })
    const wrapper = mount(Host, { attachTo: document.body })
    mounted.push(wrapper)
    await nextTick()
    const layers = Array.from(document.body.querySelectorAll<HTMLElement>('.xf-modal'))
    expect(layers).toHaveLength(2)
    expect(Number(layers[1].style.zIndex)).toBeGreaterThan(Number(layers[0].style.zIndex))

    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await nextTick()
    const visible = Array.from(document.body.querySelectorAll<HTMLElement>('.xf-modal')).filter(
      (el) => el.style.display !== 'none',
    )
    expect(visible).toHaveLength(1)
    expect(visible[0].textContent).toContain('外层')
  })
})
