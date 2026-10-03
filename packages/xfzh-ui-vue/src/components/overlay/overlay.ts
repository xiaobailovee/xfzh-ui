import type { CSSProperties } from 'vue'

export type XfOverlayAlign = 'center' | 'top'

export interface XfOverlayProps {
  modelValue?: boolean
  mask?: boolean
  maskClosable?: boolean
  lockScroll?: boolean
  zIndex?: number
  maskColor?: string
  align?: XfOverlayAlign
  teleportTo?: string | HTMLElement
}

export function lockBodyScroll() {
  if (typeof document === 'undefined') return
  const count = Number(document.body.dataset.xfLock ?? 0) + 1
  document.body.dataset.xfLock = String(count)
  if (count === 1) {
    document.body.dataset.xfOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
}

export function unlockBodyScroll() {
  if (typeof document === 'undefined') return
  const count = Math.max(0, Number(document.body.dataset.xfLock ?? 0) - 1)
  if (count === 0) {
    document.body.style.overflow = document.body.dataset.xfOverflow ?? ''
    delete document.body.dataset.xfLock
    delete document.body.dataset.xfOverflow
    return
  }
  document.body.dataset.xfLock = String(count)
}

export function overlayRootStyle(zIndex: number, maskColor?: string): CSSProperties {
  const style: CSSProperties = { zIndex }
  if (maskColor) style['--xf-overlay-mask'] = maskColor
  return style
}
