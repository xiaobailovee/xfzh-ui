export type XfBadgeType = 'primary' | 'success' | 'warning' | 'danger' | 'info'

export interface XfBadgeProps {
  value?: number | string
  max?: number
  dot?: boolean
  hidden?: boolean
  type?: XfBadgeType
  /** [x, y]，包裹元素时徽标向右、向上偏移的像素 */
  offset?: [number, number]
  /** 角标可拖动。拉远松手即已读并触发 read */
  draggable?: boolean
}
