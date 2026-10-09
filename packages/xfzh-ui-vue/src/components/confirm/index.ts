import { createApp, h, reactive } from 'vue'
import ConfirmHost from './ConfirmHost.vue'
import type { XfConfirmOptions } from './confirm'

interface QueueItem {
  options: XfConfirmOptions
  resolve: (ok: boolean) => void
}

const state = reactive({
  open: false,
  options: {} as XfConfirmOptions,
})

const queue: QueueItem[] = []
let current: QueueItem | null = null
let mounted = false

function mountHost() {
  if (mounted || typeof document === 'undefined') return
  const el = document.createElement('div')
  document.body.appendChild(el)
  createApp({
    setup() {
      return () =>
        h(ConfirmHost, {
          modelValue: state.open,
          options: state.options,
          'onUpdate:modelValue': (value: boolean) => {
            if (!value) finish(false)
          },
          onOk: () => finish(true),
          onCancel: () => finish(false),
          onClose: () => finish(false),
        })
    },
  }).mount(el)
  mounted = true
}

function showNext() {
  if (current || !queue.length) return
  current = queue.shift() ?? null
  if (!current) return
  state.options = current.options
  state.open = true
}

function finish(ok: boolean) {
  if (!current) {
    state.open = false
    return
  }
  state.open = false
  current.resolve(ok)
  current = null
  window.setTimeout(showNext, 80)
}

function open(options: XfConfirmOptions | string) {
  mountHost()
  const next = typeof options === 'string' ? { content: options } : options
  return new Promise<boolean>((resolve) => {
    queue.push({ options: next, resolve })
    showNext()
  })
}

export const confirm = {
  open,
  info: (content: string, title?: string) => open({ content, title, type: 'info' }),
  success: (content: string, title?: string) => open({ content, title, type: 'success' }),
  warning: (content: string, title?: string) => open({ content, title, type: 'warning' }),
  danger: (content: string, title?: string) => open({ content, title, type: 'danger', okType: 'danger' }),
  alert: (content: string, title?: string) => open({ content, title, showCancel: false, type: 'info' }),
}

export const XfConfirm = confirm
export type { XfConfirmOptions }
export default confirm
