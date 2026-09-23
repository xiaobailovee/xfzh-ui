import type { XfButtonType } from '../button/button'
import type { XfSize } from '../../composables/useConfig'

export type XfModalSize = XfSize | 'xl'
export type XfModalAlign = 'center' | 'top'
export type XfModalFooterAlign = 'start' | 'center' | 'end'
export type XfModalCloseReason = 'ok' | 'cancel' | 'close' | 'mask' | 'esc' | string

export interface XfModalAction {
  key: string
  label: string
  type?: XfButtonType
  plain?: boolean
  text?: boolean
  dashed?: boolean
  round?: boolean
  disabled?: boolean
  loading?: boolean
  icon?: string
  autofocus?: boolean
  /** 点击后是否关闭。确定默认跟随 closeOnOk，取消默认为 true，其余默认为 false */
  close?: boolean
}

export interface XfModalProps {
  modelValue?: boolean
  title?: string
  subtitle?: string
  icon?: string
  width?: string | number
  size?: XfModalSize
  align?: XfModalAlign
  top?: string | number
  fullscreen?: boolean
  mask?: boolean
  maskClosable?: boolean
  maskColor?: string
  closable?: boolean
  closeIcon?: string
  keyboard?: boolean
  lockScroll?: boolean
  destroyOnClose?: boolean
  draggable?: boolean
  zIndex?: number
  appendTo?: string | HTMLElement
  /** 显示默认底部栏（取消 + 确定）。传入 actions 时也会显示底部 */
  footer?: boolean
  actions?: XfModalAction[]
  okText?: string
  cancelText?: string
  okType?: XfButtonType
  okLoading?: boolean
  okDisabled?: boolean
  cancelDisabled?: boolean
  showOk?: boolean
  showCancel?: boolean
  closeOnOk?: boolean
  footerAlign?: XfModalFooterAlign
  header?: boolean
  bordered?: boolean
  loading?: boolean
  bodyStyle?: Record<string, string>
  panelClass?: string
  beforeClose?: (reason: XfModalCloseReason) => boolean | void | Promise<boolean | void>
}

export function toCssSize(value?: string | number): string | undefined {
  if (value == null || value === '') return undefined
  return typeof value === 'number' ? `${value}px` : value
}

const SIZE_WIDTH: Record<XfModalSize, string> = {
  sm: '400px',
  md: '520px',
  lg: '720px',
  xl: '920px',
}

export function modalWidthOf(size: XfModalSize = 'md', width?: string | number): string {
  return toCssSize(width) ?? SIZE_WIDTH[size] ?? SIZE_WIDTH.md
}

let lockCount = 0
let previousOverflow = ''
let previousPadding = ''

export function lockBodyScroll() {
  if (typeof document === 'undefined') return
  if (lockCount === 0) {
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    previousOverflow = document.body.style.overflow
    previousPadding = document.body.style.paddingRight
    document.body.style.overflow = 'hidden'
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`
  }
  lockCount += 1
}

export function unlockBodyScroll() {
  if (typeof document === 'undefined') return
  lockCount = Math.max(0, lockCount - 1)
  if (lockCount === 0) {
    document.body.style.overflow = previousOverflow
    document.body.style.paddingRight = previousPadding
  }
}

export function resetBodyScrollLock() {
  lockCount = 0
  if (typeof document === 'undefined') return
  document.body.style.overflow = previousOverflow
  document.body.style.paddingRight = previousPadding
}

const stack: number[] = []
let modalSeed = 0

export function nextModalId() {
  modalSeed += 1
  return modalSeed
}

export function pushModalStack(id: number) {
  stack.push(id)
}

export function popModalStack(id: number) {
  const index = stack.lastIndexOf(id)
  if (index >= 0) stack.splice(index, 1)
}

export function isTopModal(id: number) {
  return stack[stack.length - 1] === id
}

export function resetModalStack() {
  stack.length = 0
  modalSeed = 0
}

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'

export function trapFocus(root: HTMLElement, event: KeyboardEvent) {
  const nodes = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
    (el) => el.tabIndex !== -1 && el.offsetParent !== null,
  )
  if (!nodes.length) {
    event.preventDefault()
    root.focus()
    return
  }
  const first = nodes[0]
  const last = nodes[nodes.length - 1]
  const active = document.activeElement
  if (event.shiftKey && (active === first || active === root)) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}
