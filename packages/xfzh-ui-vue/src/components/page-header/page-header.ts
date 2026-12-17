export interface XfPageHeaderBreadcrumb {
  label: string
  to?: string
}

export interface XfPageHeaderProps {
  /** 页面标题 */
  title?: string
  /** 副标题 / 描述 */
  subtitle?: string
  /** 面包屑路径 */
  breadcrumbs?: XfPageHeaderBreadcrumb[]
  /** 返回按钮，触发 back 事件；传字符串则直接跳转 */
  back?: boolean | string
  /** 标题前的图标名 */
  icon?: string
  /** 标题右侧标签文字 */
  tag?: string
  /** 标签语义色 */
  tagType?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  /** 标题是否显示边框与底色 */
  bordered?: boolean
  /** 是否固定在顶部 */
  sticky?: boolean
  /** 标题字号 */
  size?: 'sm' | 'md' | 'lg'
  /** 显示分割线（底部栏） */
  footer?: boolean
}

export function toHeaderSize(value: number | string | undefined, fallback = '0px'): string {
  if (value == null || value === '') return fallback
  return typeof value === 'number' ? `${value}px` : String(value)
}
