import type { ComputedRef, InjectionKey } from 'vue'

export const XF_BREAKPOINTS = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'] as const

export type XfBreakpoint = (typeof XF_BREAKPOINTS)[number]

export const XF_BREAKPOINT_MIN: Record<XfBreakpoint, number> = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1600,
}

export type XfRowJustify = 'start' | 'end' | 'center' | 'space-around' | 'space-between' | 'space-evenly'
export type XfRowAlign = 'top' | 'middle' | 'bottom' | 'stretch' | 'start' | 'center' | 'end'

export type XfGutter = number | [number, number]
export type XfRowGutter = XfGutter | Partial<Record<XfBreakpoint, XfGutter>>
export type XfResponsive<T> = T | Partial<Record<XfBreakpoint, T>>

export interface XfColSizeObject {
  span?: number
  offset?: number
  push?: number
  pull?: number
  order?: number
  flex?: string | number
}

export type XfColSize = number | XfColSizeObject

export interface XfRowProps {
  gutter?: XfRowGutter
  justify?: XfResponsive<XfRowJustify>
  align?: XfResponsive<XfRowAlign>
  wrap?: boolean
  columns?: number
  tag?: string
}

export interface XfColProps {
  span?: number
  offset?: number
  push?: number
  pull?: number
  order?: number
  flex?: string | number
  xs?: XfColSize
  sm?: XfColSize
  md?: XfColSize
  lg?: XfColSize
  xl?: XfColSize
  xxl?: XfColSize
  tag?: string
}

export interface XfGridContext {
  columns: ComputedRef<number>
}

export const gridContextKey: InjectionKey<XfGridContext> = Symbol('xf-grid')

export function isBreakpointMap<T>(value: XfResponsive<T>): value is Partial<Record<XfBreakpoint, T>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function resolveByBreakpoint<T>(
  value: XfResponsive<T> | undefined,
  breakpoint: XfBreakpoint,
  fallback: T,
): T {
  if (value == null) return fallback
  if (!isBreakpointMap(value)) return value
  let resolved = fallback
  for (const item of XF_BREAKPOINTS) {
    const next = value[item]
    if (next != null) resolved = next
    if (item === breakpoint) break
  }
  return resolved
}

export function normalizeGutter(value: XfGutter): [number, number] {
  if (Array.isArray(value)) return [Number(value[0] ?? 0), Number(value[1] ?? 0)]
  const amount = Number(value ?? 0)
  return [amount, 0]
}

export function parseFlex(flex: string | number): string {
  if (typeof flex === 'number') return `${flex} ${flex} auto`
  const text = String(flex).trim()
  if (/^\d+(\.\d+)?$/.test(text)) return `${text} ${text} auto`
  if (text === 'auto') return '1 1 auto'
  if (text === 'none') return 'none'
  if (/^\d+(\.\d+)?(px|%|em|rem|vw|vh)$/.test(text)) return `0 0 ${text}`
  return text
}

export function normalizeColSize(value: XfColSize | undefined): XfColSizeObject {
  if (value == null) return {}
  if (typeof value === 'number') return { span: value }
  return { ...value }
}

export function resolveColSize(props: XfColProps, breakpoint: XfBreakpoint): XfColSizeObject {
  const merged: XfColSizeObject = {
    span: props.span,
    offset: props.offset,
    push: props.push,
    pull: props.pull,
    order: props.order,
    flex: props.flex,
  }
  for (const item of XF_BREAKPOINTS) {
    const size = props[item]
    if (size != null) Object.assign(merged, normalizeColSize(size))
    if (item === breakpoint) break
  }
  return merged
}

export function mapJustify(value: XfRowJustify) {
  if (value === 'start') return 'flex-start'
  if (value === 'end') return 'flex-end'
  return value
}

export function mapAlign(value: XfRowAlign) {
  if (value === 'top' || value === 'start') return 'flex-start'
  if (value === 'middle' || value === 'center') return 'center'
  if (value === 'bottom' || value === 'end') return 'flex-end'
  return 'stretch'
}
