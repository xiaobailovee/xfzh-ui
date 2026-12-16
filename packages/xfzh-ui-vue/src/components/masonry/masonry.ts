import type { XfBreakpoint, XfResponsive } from '../grid/grid'

/** 列数：固定数字，或按断点配置（未命中的断点沿用更小的断点） */
export type XfMasonryColumns = number | Partial<Record<XfBreakpoint, number>>

/** 间距：单个数值同时作用于横向与纵向，或按断点配置 */
export type XfMasonryGap = number | Partial<Record<XfBreakpoint, number>>

/** 间距：单个值、按断点配置，或 [横向, 纵向] */
export type XfMasonryGutter = XfMasonryGap | [XfMasonryGap, XfMasonryGap]

export interface XfMasonryItem {
  key?: string | number
  /** 自定义数据，原样传给 itemRender */
  data?: unknown
  /** 直接把内容挂到子项上，优先于 itemRender 与默认插槽 */
  children?: unknown
  /** 固定放入某一列（从 0 开始） */
  column?: number
  /** 指定高度（像素），首帧测量前可用它避免抖动 */
  height?: number
}

export interface XfMasonryProps {
  /** 列数，固定值或响应式对象 */
  columns?: XfMasonryColumns
  /** 子项间距，支持固定值、断点对象与 [横向, 纵向] */
  gutter?: XfMasonryGutter
  /** 数据项。与 itemRender 或默认插槽配合使用 */
  items?: XfMasonryItem[]
  /** 子项渲染函数 */
  itemRender?: (item: XfMasonryItem & { index: number; column: number }) => unknown
  /** 持续监听子项尺寸变化（默认只在数据与列数变化时重排） */
  fresh?: boolean
}

export type XfMasonryHeightData = [key: string | number, height: number, column?: number]

export interface XfMasonryPosition {
  column: number
  top: number
}

export interface XfMasonryLayout {
  positions: Map<string | number, XfMasonryPosition>
  totalHeight: number
}

function isResponsive<T>(value: unknown): value is Partial<Record<XfBreakpoint, T>> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** 按当前断点取值：从 xs 起依次覆盖，遇到当前断点停止 */
export function resolveResponsive<T>(
  value: XfResponsive<T> | undefined,
  breakpoint: XfBreakpoint,
  fallback: T,
): T {
  if (value == null) return fallback
  if (!isResponsive<T>(value)) return value as T
  let resolved = fallback
  for (const item of ['xs', 'sm', 'md', 'lg', 'xl', 'xxl'] as const) {
    const next = value[item]
    if (next != null) resolved = next as T
    if (item === breakpoint) break
  }
  return resolved
}

export function normalizeColumns(value: XfMasonryColumns | undefined, breakpoint: XfBreakpoint): number {
  if (typeof value === 'number') return Math.max(1, Math.floor(value))
  return Math.max(1, Math.floor(resolveResponsive<number>(value, breakpoint, 3)))
}

function normalizeGap(value: XfMasonryGap | undefined, breakpoint: XfBreakpoint): number {
  if (value == null) return 0
  return Math.max(0, resolveResponsive<number>(value, breakpoint, 0))
}

/** 归一化间距为 [横向, 纵向] */
export function normalizeMasonryGutter(
  value: XfMasonryGutter | undefined,
  breakpoint: XfBreakpoint,
): [number, number] {
  if (Array.isArray(value)) {
    return [normalizeGap(value[0], breakpoint), normalizeGap(value[1], breakpoint)]
  }
  const single = normalizeGap(value, breakpoint)
  return [single, single]
}

/**
 * 最短列优先的瀑布流布局：按顺序把每项放进当前最矮的一列，
 * 返回每项的列号、顶部偏移与容器总高度。
 */
export function computeMasonryLayout(
  heights: XfMasonryHeightData[],
  columnCount: number,
  verticalGutter: number,
): XfMasonryLayout {
  const columns = Math.max(1, columnCount)
  const columnHeights = new Array<number>(columns).fill(0)
  const positions = new Map<string | number, XfMasonryPosition>()

  for (const [key, height, forcedColumn] of heights) {
    let target = forcedColumn ?? columnHeights.indexOf(Math.min(...columnHeights))
    target = Math.max(0, Math.min(target, columns - 1))
    const top = columnHeights[target]
    positions.set(key, { column: target, top })
    columnHeights[target] = top + height + verticalGutter
  }

  const totalHeight = Math.max(0, Math.max(...columnHeights) - (heights.length ? verticalGutter : 0))
  return { positions, totalHeight }
}
