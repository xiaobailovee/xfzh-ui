import type { XfModalCloseReason } from '../modal/modal'

export type XfDrawerPlacement = 'right' | 'left' | 'top' | 'bottom'

export type XfDrawerCloseReason = XfModalCloseReason

export interface XfDrawerProps {
  modelValue?: boolean
  title?: string
  /** 弹出方向 */
  placement?: XfDrawerPlacement
  /** 尺寸。左右方向为宽度，上下方向为高度。数字按像素计算 */
  size?: string | number
  mask?: boolean
  maskClosable?: boolean
  closable?: boolean
  keyboard?: boolean
  lockScroll?: boolean
  destroyOnClose?: boolean
  zIndex?: number
  appendTo?: string | HTMLElement
  header?: boolean
  bodyStyle?: Record<string, string>
  beforeClose?: (reason: XfDrawerCloseReason) => boolean | void | Promise<boolean | void>
}

export function drawerSizeOf(size?: string | number): string | undefined {
  if (size == null || size === '') return undefined
  return typeof size === 'number' ? `${size}px` : size
}
