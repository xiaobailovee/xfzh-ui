export type XfNotificationType = 'success' | 'warning' | 'danger' | 'info'

export type XfNotificationPlacement = 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'

export interface XfNotificationOptions {
  /** 标题。不传时只显示正文 */
  title?: string
  content: string
  type?: XfNotificationType
  /** 自动关闭毫秒数，0 表示不自动关闭 */
  duration?: number
  /** 是否显示关闭按钮，默认显示 */
  closable?: boolean
  /** 展示位置，默认右上角 */
  placement?: XfNotificationPlacement
  /** 自定义图标名，默认按 type 选择 */
  icon?: string
  /** 点击通知卡片时触发 */
  onClick?: (id: number) => void
}

export interface XfNotificationItem {
  id: number
  title?: string
  content: string
  type: XfNotificationType
  duration: number
  closable: boolean
  placement: XfNotificationPlacement
  icon?: string
  onClick?: (id: number) => void
}
