export type XfPopoverTrigger = 'hover' | 'click' | 'focus'

export interface XfPopoverProps {
  content?: string
  placement?: 'top' | 'bottom' | 'left' | 'right'
  trigger?: XfPopoverTrigger
  disabled?: boolean
  /** 弹层宽度。数字按像素计算 */
  width?: number | string
}
