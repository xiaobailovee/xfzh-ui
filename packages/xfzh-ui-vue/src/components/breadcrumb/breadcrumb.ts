import { defineComponent, type ComputedRef, type InjectionKey, type PropType, type Slot, type VNode } from 'vue'
import type { XfSize } from '../../composables/useConfig'

export type XfBreadcrumbTo = string | Record<string, unknown>

export interface XfBreadcrumbItemData {
  key?: string
  label?: string
  href?: string
  to?: XfBreadcrumbTo
  replace?: boolean
  target?: string
  icon?: string
  disabled?: boolean
  children?: XfBreadcrumbItemData[]
}

export interface XfBreadcrumbProps {
  separator?: string
  separatorIcon?: string
  items?: XfBreadcrumbItemData[]
  maxCount?: number
  size?: XfSize
  tag?: string
}

export interface XfBreadcrumbItemProps {
  href?: string
  to?: XfBreadcrumbTo
  replace?: boolean
  target?: string
  icon?: string
  disabled?: boolean
  isLast?: boolean
}

export interface XfBreadcrumbClickInfo {
  item?: XfBreadcrumbItemData
  href?: string
  to?: XfBreadcrumbTo
  event: MouseEvent
}

export interface XfBreadcrumbContext {
  separator: ComputedRef<string>
  separatorIcon: ComputedRef<string | undefined>
  separatorSlot?: Slot
  size: ComputedRef<XfSize>
  lastId: ComputedRef<string>
  register: (id: string) => void
  unregister: (id: string) => void
  emitClick: (info: XfBreadcrumbClickInfo) => void
}

export const breadcrumbContextKey: InjectionKey<XfBreadcrumbContext> = Symbol('xf-breadcrumb')

export const XfNodes = defineComponent({
  name: 'XfNodes',
  props: {
    nodes: { type: [Array, Object] as PropType<VNode[] | VNode | null> },
  },
  setup(props) {
    return () => props.nodes ?? null
  },
})

export function itemKey(item: XfBreadcrumbItemData, index: number) {
  return item.key ?? item.href ?? (typeof item.to === 'string' ? item.to : undefined) ?? `crumb-${index}`
}

export function collapseItems(items: XfBreadcrumbItemData[], maxCount?: number) {
  if (!maxCount || items.length <= maxCount) {
    return { head: items, collapsed: [] as XfBreadcrumbItemData[], tail: [] as XfBreadcrumbItemData[] }
  }
  if (maxCount <= 1) {
    return { head: [], collapsed: items.slice(0, -1), tail: items.slice(-1) }
  }
  if (maxCount === 2) {
    return { head: [], collapsed: items.slice(0, -1), tail: items.slice(-1) }
  }
  const tailCount = maxCount - 2
  return {
    head: items.slice(0, 1),
    collapsed: items.slice(1, items.length - tailCount),
    tail: items.slice(items.length - tailCount),
  }
}
