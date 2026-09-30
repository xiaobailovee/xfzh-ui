export interface XfSpinProps {
  /** 是否处于加载状态 */
  loading?: boolean
  /** 覆盖整个视口 */
  fullscreen?: boolean
  /** 加载提示文字 */
  text?: string
  /** 尺寸，不传则跟随 ConfigProvider */
  size?: 'sm' | 'md' | 'lg'
}

export const SPIN_ICON_SIZE: Record<'sm' | 'md' | 'lg', number> = {
  sm: 16,
  md: 22,
  lg: 30,
}
