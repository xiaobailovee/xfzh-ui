import { createApp, h, reactive } from 'vue'
import NotificationHost from './NotificationHost.vue'
import type {
  XfNotificationItem,
  XfNotificationOptions,
  XfNotificationPlacement,
  XfNotificationType,
} from './notification'

const state = reactive({ list: [] as XfNotificationItem[] })
const timers = new Map<number, number>()
let seed = 0
let mounted = false

function mountHost() {
  if (mounted || typeof document === 'undefined') return
  const el = document.createElement('div')
  document.body.appendChild(el)
  createApp({
    setup() {
      return () =>
        h(NotificationHost, {
          items: state.list,
          onClose: close,
          onClick: (item: XfNotificationItem) => item.onClick?.(item.id),
        })
    },
  }).mount(el)
  mounted = true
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

function open(options: XfNotificationOptions | string) {
  mountHost()
  const opts = typeof options === 'string' ? { content: options } : options
  const duration = opts.duration ?? 4500
  const id = ++seed
  const item: XfNotificationItem = {
    id,
    title: opts.title,
    content: opts.content,
    type: opts.type ?? 'info',
    duration,
    closable: opts.closable ?? true,
    placement: opts.placement ?? 'top-right',
    icon: opts.icon,
    onClick: opts.onClick,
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

function typed(type: XfNotificationType) {
  return (
    content: string | Omit<XfNotificationOptions, 'type'>,
    title?: string,
  ) => {
    if (typeof content === 'string') {
      return open(title === undefined ? { type, content } : { type, content, title })
    }
    return open({ ...content, type })
  }
}

export const notification = {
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

export const XfNotification = notification

export type {
  XfNotificationItem,
  XfNotificationOptions,
  XfNotificationPlacement,
  XfNotificationType,
}
