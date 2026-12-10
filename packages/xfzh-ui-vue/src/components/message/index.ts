import { createApp, h, reactive } from 'vue'
import MessageHost from './MessageHost.vue'
import type { XfMessageItem, XfMessageOptions, XfMessageType } from './message'

const state = reactive({ list: [] as XfMessageItem[] })
const timers = new Map<number, number>()
let seed = 0
let host: HTMLElement | null = null

/**
 * The host element is created once and reused. It is checked against the document on
 * every call, not just the first: a hot reload, or a page that replaces body content,
 * can detach it, and a stale `mounted` flag would then swallow every later message.
 */
function mountHost() {
  if (typeof document === 'undefined') return
  if (host && host.isConnected) return
  host = document.createElement('div')
  document.body.appendChild(host)
  createApp({
    setup() {
      return () =>
        h(MessageHost, {
          messages: state.list,
          onClose: close,
        })
    },
  }).mount(host)
}

function clearTimer(id: number) {
  const timer = timers.get(id)
  if (timer) {
    window.clearTimeout(timer)
    timers.delete(id)
  }
}

function close(id: number) {
  clearTimer(id)
  const index = state.list.findIndex((item) => item.id === id)
  if (index >= 0) state.list.splice(index, 1)
}

function open(options: XfMessageOptions | string) {
  mountHost()
  const opts = typeof options === 'string' ? { content: options } : options
  const duration = opts.duration ?? 3000
  const id = ++seed
  const item: XfMessageItem = {
    id,
    type: opts.type ?? 'info',
    content: opts.content,
    duration,
    closable: opts.closable ?? duration === 0,
    icon: opts.icon,
    color: opts.color,
  }
  state.list.push(item)
  if (duration > 0) {
    timers.set(
      id,
      window.setTimeout(() => close(id), duration),
    )
  }
  return id
}

function typed(type: XfMessageType) {
  return (content: string | Omit<XfMessageOptions, 'type'>, duration?: number) => {
    if (typeof content === 'string') {
      return open(duration === undefined ? { type, content } : { type, content, duration })
    }
    return open({ ...content, type })
  }
}

export const message = {
  open,
  info: typed('info'),
  success: typed('success'),
  warning: typed('warning'),
  danger: typed('danger'),
  close,
  closeAll() {
    for (const id of timers.keys()) clearTimer(id)
    state.list.splice(0)
  },
}

export const XfMessage = message

export type { XfMessageOptions, XfMessageType }
