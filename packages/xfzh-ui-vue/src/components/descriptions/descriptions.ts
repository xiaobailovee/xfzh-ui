import type { ComputedRef, InjectionKey } from 'vue'
import type { XfSize } from '../../composables/useConfig'

export type XfDescriptionsLayout = 'horizontal' | 'vertical'
export type XfDescriptionsAlign = 'left' | 'center' | 'right'

export interface XfDescriptionsItemData {
  label?: string
  value?: string
  span?: number
  labelAlign?: XfDescriptionsAlign
  align?: XfDescriptionsAlign
}

export interface XfDescriptionsProps {
  title?: string
  extra?: string
  column?: number
  bordered?: boolean
  size?: XfSize
  layout?: XfDescriptionsLayout
  colon?: boolean
  labelWidth?: number | string
  items?: XfDescriptionsItemData[]
}

export interface XfDescriptionsItemProps {
  label?: string
  span?: number
  labelAlign?: XfDescriptionsAlign
  align?: XfDescriptionsAlign
}

export interface XfDescriptionsItemRecord {
  id: number
  span: () => number
  label: () => string
  labelAlign?: () => XfDescriptionsAlign | undefined
  align?: () => XfDescriptionsAlign | undefined
  labelNodes: () => unknown
  valueNodes: () => unknown
}

export interface XfDescriptionsContext {
  colon: ComputedRef<boolean>
  layout: ComputedRef<XfDescriptionsLayout>
  stamp: ComputedRef<number>
  register: (item: XfDescriptionsItemRecord) => () => void
}

export const descriptionsContextKey: InjectionKey<XfDescriptionsContext> = Symbol('xf-descriptions')

export interface XfDescriptionCell {
  key: string
  label: string
  span: number
  labelAlign?: XfDescriptionsAlign
  align?: XfDescriptionsAlign
  labelNodes?: unknown
  valueNodes?: unknown
  value?: string
}

export function toRows(cells: XfDescriptionCell[], column: number) {
  const cols = Math.max(1, column)
  const rows: Array<Array<XfDescriptionCell & { span: number }>> = []
  let current: Array<XfDescriptionCell & { span: number }> = []
  let used = 0

  for (const cell of cells) {
    const span = Math.min(Math.max(1, cell.span || 1), cols)
    if (used + span > cols && current.length) {
      const last = current[current.length - 1]
      last.span += cols - used
      rows.push(current)
      current = []
      used = 0
    }
    const nextSpan = used + span > cols ? cols : span
    current.push({ ...cell, span: nextSpan })
    used += nextSpan
    if (used >= cols) {
      rows.push(current)
      current = []
      used = 0
    }
  }

  if (current.length) {
    const last = current[current.length - 1]
    last.span += cols - used
    rows.push(current)
  }
  return rows
}

export function toCssSize(value: number | string | undefined) {
  if (value == null) return undefined
  return typeof value === 'number' ? `${value}px` : value
}
