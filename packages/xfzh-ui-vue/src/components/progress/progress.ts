export type XfProgressType = 'line' | 'circle'

export type XfProgressStatus = 'success' | 'warning' | 'danger'

export interface XfProgressProps {
  /** 进度百分比，0 到 100，超出会收拢 */
  percentage: number
  /** 展示形态 */
  type?: XfProgressType
  /** 线条粗细（线形为轨道高度，环形为描边宽度）。数字按像素计算 */
  strokeWidth?: number
  /** 环形直径。数字按像素计算 */
  width?: number
  /** 自定义进度色 */
  color?: string
  /** 状态色。不传时到 100 自动显示成功 */
  status?: XfProgressStatus
  /** 显示进度文字 */
  showText?: boolean
  /** 自定义进度文字 */
  format?: (percentage: number) => string
  /** 线形的流动动画，用于未知进度的加载 */
  indeterminate?: boolean
}

export const clampPercentage = (value: number) => Math.min(100, Math.max(0, value))

export const LINE_STROKE_WIDTH = 8
export const CIRCLE_STROKE_WIDTH = 6
export const CIRCLE_WIDTH = 120
