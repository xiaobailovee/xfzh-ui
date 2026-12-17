export interface XfVirtualListProps {
  /** 全部数据 */
  items?: unknown[]
  /** 固定行高（像素），默认 40 */
  itemHeight?: number
  /** 可视高度，默认 320 */
  height?: number | string
  /** 预渲染的缓冲行数，默认 5 */
  overscan?: number
  /** 取唯一键，默认使用索引 */
  itemKey?: (item: unknown, index: number) => string | number
  /** 空状态文案 */
  emptyText?: string
}

export function toCssHeight(value: number | string | undefined, fallback = 320): string {
  if (value == null || value === '') return `${fallback}px`
  return typeof value === 'number' ? `${value}px` : String(value)
}

/** 根据滚动位置计算当前应渲染的区间 */
export function visibleRange(
  scrollTop: number,
  viewportHeight: number,
  itemHeight: number,
  total: number,
  overscan: number,
): { start: number; end: number } {
  if (total <= 0 || itemHeight <= 0) return { start: 0, end: 0 }
  const first = Math.floor(Math.max(0, scrollTop) / itemHeight)
  const visibleCount = Math.ceil(Math.max(0, viewportHeight) / itemHeight) + 1
  const start = Math.max(0, first - overscan)
  const end = Math.min(total, first + visibleCount + overscan)
  return { start, end }
}

export function listHeight(total: number, itemHeight: number): number {
  return Math.max(0, total) * Math.max(0, itemHeight)
}
