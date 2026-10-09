import type { InjectionKey, Ref } from 'vue'

export type XfCollapseName = string | number

export interface XfCollapseProps {
  modelValue?: XfCollapseName | XfCollapseName[]
  accordion?: boolean
}

export interface XfCollapseItemProps {
  name?: XfCollapseName
  title?: string
  disabled?: boolean
}

export interface XfCollapseContext {
  active: Ref<XfCollapseName[]>
  toggle: (name: XfCollapseName) => void
  /** 未提供 name 的子项按出现顺序取号 */
  register: () => number
}

export const COLLAPSE_KEY: InjectionKey<XfCollapseContext> = Symbol('xf-collapse')
