export type XMessageType = 'success' | 'warning' | 'danger' | 'info'

export interface XMessageOptions {
  type?: XMessageType
  content: string
  /** 自动关闭毫秒数，0 表示不自动关闭 */
  duration?: number
  /** 是否显示关闭按钮 */
  closable?: boolean
  /** 自定义图标名，默认按 type 选择 */
  icon?: string
  /** 自定义文字与图标颜色 */
  color?: string
}

export interface XMessageItem extends XMessageOptions {
  id: number
  type: XMessageType
  duration: number
  closable: boolean
}
