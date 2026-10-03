import type { ComputedRef, InjectionKey, Ref, CSSProperties } from 'vue'

export type XfSplitterLayout = 'horizontal' | 'vertical'
export type XfSplitterSize = number | string

export interface XfSplitterProps {
  layout?: XfSplitterLayout
  lazy?: boolean
}

export interface XfSplitterPanelProps {
  size?: XfSplitterSize
  defaultSize?: XfSplitterSize
  min?: XfSplitterSize
  max?: XfSplitterSize
  resizable?: boolean
  collapsible?: boolean
}

export interface XfSplitterPanelState {
  min: number
  max: number
  resizable: boolean
  collapsible: boolean
  preferred: number | undefined
  defaultSize: number | undefined
}

export interface XfSplitterPanelRecord {
  id: number
  getState: (total: number) => XfSplitterPanelState
  setSize: (px: number | undefined) => void
  setCollapsed: (collapsed: boolean) => void
  isCollapsed: () => boolean
}

export interface XfSplitterContext {
  layout: ComputedRef<XfSplitterLayout>
  stamp: Ref<number>
  register: (panel: XfSplitterPanelRecord) => () => void
  paneStyle: (id: number) => CSSProperties | undefined
  showBarAfter: (id: number) => boolean
  canResizeAfter: (id: number) => boolean
  canCollapse: (id: number) => boolean
  beginResize: (id: number, event: PointerEvent) => void
  toggleCollapse: (id: number) => void
  dragging: Ref<boolean>
}

export const splitterContextKey: InjectionKey<XfSplitterContext> = Symbol('xf-splitter')

export function parseSplitterSize(value: XfSplitterSize | undefined, total: number): number | undefined {
  if (value == null) return undefined
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return undefined
    if (value >= 0 && value <= 1) return total * value
    return value
  }
  const text = String(value).trim()
  if (!text) return undefined
  if (text.endsWith('%')) {
    const percent = Number.parseFloat(text)
    return Number.isFinite(percent) ? (total * percent) / 100 : undefined
  }
  const numeric = Number.parseFloat(text)
  return Number.isFinite(numeric) ? numeric : undefined
}

export const SPLITTER_BAR_SIZE = 8

export function clamp(value: number, min: number, max: number) {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

export function redistribute(sizes: number[], index: number, delta: number, mins: number[], maxs: number[]) {
  const next = sizes.slice()
  const left = index
  const right = index + 1
  if (right >= next.length) return next

  if (delta >= 0) {
    const applied = Math.min(delta, next[right] - mins[right], maxs[left] - next[left])
    next[left] += applied
    next[right] -= applied
    return next
  }

  const applied = Math.min(-delta, next[left] - mins[left], maxs[right] - next[right])
  next[left] -= applied
  next[right] += applied
  return next
}
