import type { ComputedRef, CSSProperties, InjectionKey, VNode } from 'vue'
import { Comment, Fragment, Text } from 'vue'
import type { XfBreakpoint } from '../grid/grid'

export type XfLayoutDirection = 'horizontal' | 'vertical' | 'auto'
export type XfSiderTheme = 'light' | 'dark'
export type XfSiderPlacement = 'start' | 'end'
export type XfSiderCollapseType = 'click' | 'responsive'
export type XfLayoutOverflow = 'auto' | 'hidden' | 'visible'

export interface XfLayoutProps {
  direction?: XfLayoutDirection
  hasSider?: boolean
  fill?: boolean
  tag?: string
}

export interface XfSiderContext {
  collapsed: ComputedRef<boolean>
  theme: ComputedRef<XfSiderTheme>
  placement: ComputedRef<XfSiderPlacement>
}

export const siderContextKey: InjectionKey<XfSiderContext> = Symbol('xf-sider')

export interface XfHeaderProps {
  height?: number | string
  padding?: number | string
  sticky?: boolean
  bordered?: boolean
  tag?: string
}

export interface XfFooterProps {
  height?: number | string
  sticky?: boolean
  bordered?: boolean
  tag?: string
}

export interface XfContentProps {
  padding?: number | string
  overflow?: XfLayoutOverflow
  tag?: string
}

export interface XfSiderProps {
  width?: number | string
  collapsedWidth?: number | string
  collapsed?: boolean
  defaultCollapsed?: boolean
  collapsible?: boolean
  showTrigger?: boolean
  breakpoint?: XfBreakpoint
  placement?: XfSiderPlacement
  reverseArrow?: boolean
  theme?: XfSiderTheme
  overlay?: boolean
  zeroWidthTriggerStyle?: CSSProperties
  tag?: string
}

export function toCssSize(value: number | string | undefined, fallback = '0px'): string {
  if (value == null || value === '') return fallback
  if (typeof value === 'number') return `${value}px`
  const text = String(value).trim()
  if (/^-?\d+(\.\d+)?$/.test(text)) return `${text}px`
  return text
}

export function sizeToNumber(value: number | string | undefined): number {
  if (typeof value === 'number') return value
  const parsed = Number.parseFloat(String(value ?? ''))
  return Number.isFinite(parsed) ? parsed : 0
}

export function flattenVNodes(nodes: VNode[]): VNode[] {
  const result: VNode[] = []
  for (const node of nodes) {
    if (node.type === Comment) continue
    if (node.type === Fragment && Array.isArray(node.children)) {
      result.push(...flattenVNodes(node.children as VNode[]))
      continue
    }
    if (node.type === Text && String(node.children).trim() === '') continue
    result.push(node)
  }
  return result
}

export function vnodeName(vnode: VNode): string {
  const type = vnode.type as { name?: string; __name?: string } | string
  if (typeof type === 'string') return type
  if (type && typeof type === 'object') return type.name || type.__name || ''
  return ''
}
