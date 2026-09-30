export type XfResultStatus = 'success' | 'warning' | 'danger' | 'info'

export interface XfResultProps {
  /** 结果状态，决定默认图标、标题和颜色 */
  status?: XfResultStatus
  /** 标题。不传时按状态使用默认文案 */
  title?: string
  /** 补充描述 */
  description?: string
  /** 自定义图标名，默认按状态选择 */
  icon?: string
}

export const RESULT_DEFAULTS: Record<XfResultStatus, { icon: string; title: string }> = {
  success: { icon: 'success', title: '操作成功' },
  warning: { icon: 'warning', title: '需要注意' },
  danger: { icon: 'error', title: '操作失败' },
  info: { icon: 'info', title: '暂无结果' },
}
