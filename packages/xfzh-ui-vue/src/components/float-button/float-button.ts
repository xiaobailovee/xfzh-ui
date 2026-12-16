import type { InjectionKey } from 'vue'
import type { XfBadgeType } from '../badge/badge'

export type XfFloatButtonType = 'default' | 'primary'

export type XfFloatButtonShape = 'circle' | 'square'

export type XfFloatButtonGroupTrigger = 'click' | 'hover'

export type XfFloatButtonGroupPlacement = 'top' | 'bottom'

export interface XfFloatButtonBadge {
  value?: number | string
  max?: number
  dot?: boolean
  hidden?: boolean
  type?: XfBadgeType
  offset?: [number, number]
}

export type XfFloatButtonGroupShape = XfFloatButtonShape

export interface XfFloatButtonProps {
  /** 按钮类型 */
  type?: XfFloatButtonType
  /** 外形：圆形或方形（方形可带文字说明） */
  shape?: XfFloatButtonShape
  /** 图标名，也可用 #icon 插槽 */
  icon?: string
  /** 图标下方的文字说明，方形按钮更合适 */
  description?: string
  /** 悬停时显示的文字提示 */
  tooltip?: string
  /** 作为链接渲染时的地址 */
  href?: string
  /** 链接的 target */
  target?: string
  /** 角标配置，透传给 Badge */
  badge?: XfFloatButtonBadge
  /** 禁用 */
  disabled?: boolean
  /** 距离视口右边缘的距离（px） */
  right?: number
  /** 距离视口底边缘的距离（px） */
  bottom?: number
  /** 内联模式：随文档流排列而非固定定位 */
  inline?: boolean
}

export interface XfFloatButtonGroupProps {
  /** 触发方式。不传时是静态堆叠，不出现展开按钮 */
  trigger?: XfFloatButtonGroupTrigger
  /** 展开状态，支持 v-model:open */
  open?: boolean
  /** 子按钮外形 */
  shape?: XfFloatButtonGroupShape
  /** 子按钮类型 */
  type?: XfFloatButtonType
  /** 展开按钮的悬停提示 */
  tooltip?: string
  /** 展开按钮下方的文字说明 */
  description?: string
  /** 收起时的图标名 */
  icon?: string
  /** 展开时的图标名 */
  closeIcon?: string
  /** 子按钮展开方向 */
  placement?: XfFloatButtonGroupPlacement
  /** 距离视口右边缘的距离（px） */
  right?: number
  /** 距离视口底边缘的距离（px） */
  bottom?: number
  /** 内联模式：随文档流排列而非固定定位 */
  inline?: boolean
}

export interface XfFloatButtonGroupContext {
  shape: () => XfFloatButtonGroupShape
}

export const FLOAT_BUTTON_GROUP_KEY: InjectionKey<XfFloatButtonGroupContext> = Symbol(
  'xf-float-button-group',
)
