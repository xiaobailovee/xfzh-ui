import type { InjectionKey } from 'vue'

export interface XfListInject {
  size: () => 'sm' | 'md' | 'lg' | undefined
}

export const LIST_KEY: InjectionKey<XfListInject> = Symbol('XfList')

export interface XfListProps {
  /** 列表头部的说明文字，也可用插槽替换 */
  header?: string
  /** 列表底部的说明文字，也可用插槽替换 */
  footer?: string
  /** 显示外边框 */
  bordered?: boolean
  /** 列表项之间显示分隔线 */
  split?: boolean
  /** 尺寸，不传则跟随 ConfigProvider */
  size?: 'sm' | 'md' | 'lg'
}

export interface XfListItemProps {
  /** 列表项右侧的附加内容，也可用插槽替换 */
  extra?: string
}
