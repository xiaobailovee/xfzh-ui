import { createApp, h, reactive } from 'vue'
import MessageHost from './MessageHost.vue'
import type { XfMessageItem, XfMessageOptions, XfMessageType } from './message'

const state = reactive({ list: [] as XfMessageItem[] })
let seed = 0
let mounted = false

function mountHost() {
  if (mounted || typeof document === 'undefined') return
  const el = document.createElement('div')
  document.body.appendChild(el)
  createApp({
    setup() {
      return () =>
        h(MessageHost, {
          messages: state.list,
          onClose: close,
        })
    },
  }).mount(el)
  mounted = true
}

function close(id: number) {
  const index = state.list.findIndex((item) => item.id === id)
  if (index >= 0) state.list.splice(index, 1)
}

function open(options: XfMessageOptions | string) {
  mountHost()
  const opts = typeof options === 'string' ? { content: options } : options
  const id = ++seed
  const item: XfMessageItem = { id, type: 'info', duration: 3000, ...opts }
  state.list.push(item)
  if (item.duration && item.duration > 0) {
    window.setTimeout(() => close(id), item.duration)
  }
  return id
}

function typed(type: XfMessageType) {
  return (content: string, duration?: number) => open({ type, content, duration })
}

export const message = {
  open,
  info: typed('info'),
  success: typed('success'),
  warning: typed('warning'),
  danger: typed('danger'),
  close,
  closeAll() {
    state.list.splice(0)
  },
}

export type { XfMessageOptions, XfMessageType }
