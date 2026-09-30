export interface XfSkeletonProps {
  /** 加载中显示骨架，false 时渲染默认插槽内容 */
  loading?: boolean
  /** 显示头部圆形占位 */
  avatar?: boolean
  /** 显示标题占位。设为 false 时只有段落行 */
  title?: boolean
  /** 段落占位的行数 */
  rows?: number
  /** 是否显示流光动画 */
  animated?: boolean
  /** 尺寸，不传则跟随 ConfigProvider */
  size?: 'sm' | 'md' | 'lg'
}
