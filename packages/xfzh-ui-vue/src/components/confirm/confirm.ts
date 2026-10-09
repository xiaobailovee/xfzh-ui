import type { XfButtonType } from '../button/button'
import type { XfModalProps } from '../modal/modal'

export interface XfConfirmOptions {
  title?: string
  content?: string
  type?: 'info' | 'success' | 'warning' | 'danger'
  okText?: string
  cancelText?: string
  okType?: XfButtonType
  showCancel?: boolean
  closable?: boolean
}

export interface XfConfirmInstance {
  close: (reason?: string) => void
}

export function iconOf(type: XfConfirmOptions['type']) {
  if (type === 'success') return 'success'
  if (type === 'warning') return 'warning'
  if (type === 'danger') return 'error'
  return 'info'
}

export function modalPropsOf(options: XfConfirmOptions): Partial<XfModalProps> {
  return {
    title: options.title,
    icon: iconOf(options.type),
    okText: options.okText,
    cancelText: options.cancelText,
    okType: options.okType ?? (options.type === 'danger' ? 'danger' : 'primary'),
    showCancel: options.showCancel,
    closable: options.closable,
    size: 'sm',
    footer: true,
    align: 'center',
  }
}
