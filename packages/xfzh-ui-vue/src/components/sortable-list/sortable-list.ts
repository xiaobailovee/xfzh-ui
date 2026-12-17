export type XfSortableKey = string | number

export interface XfSortableItem {
  /** 唯一标识，未提供时用索引 */
  key?: XfSortableKey
  /** 展示文字，或通过默认插槽自定义内容 */
  label?: string
  /** 禁用拖拽 */
  disabled?: boolean
  /** 自定义数据，原样传给插槽 */
  data?: unknown
}

export interface XfSortableListProps {
  /** 数据项列表，支持 v-model */
  modelValue?: XfSortableItem[]
  /** 横向排列 */
  horizontal?: boolean
  /** 是否只在拖拽手柄上开始拖动，默认 false（整个条目都可拖动） */
  handleOnly?: boolean
  /** 禁用全部拖拽 */
  disabled?: boolean
  /** 键盘排序步长（Alt + 方向键 / 按钮），默认 1 */
  keyboardStep?: number
  /** 空状态文案 */
  emptyText?: string
}

export function itemKeyOf(item: XfSortableItem, index: number): XfSortableKey {
  return item.key ?? index
}

/** 将原数组中的 from 项移动到 to 位置，返回新数组 */
export function moveItem<T>(list: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) return list.slice()
  const next = list.slice()
  const [moved] = next.splice(from, 1)
  next.splice(to, 0, moved)
  return next
}

export function moveItemByKey<T>(list: T[], fromKey: XfSortableKey, toKey: XfSortableKey, keyOf: (item: T, index: number) => XfSortableKey): T[] {
  const from = list.findIndex((item, index) => keyOf(item, index) === fromKey)
  const to = list.findIndex((item, index) => keyOf(item, index) === toKey)
  if (from < 0 || to < 0) return list.slice()
  return moveItem(list, from, to)
}

/** 计算拖拽落点：把目标索引换算成最终插入位置 */
export function reorder(list: number[], from: number, insertBefore: number): number[] {
  const next = list.slice()
  const [moved] = next.splice(from, 1)
  let target = insertBefore
  if (from < insertBefore) target -= 1
  target = Math.max(0, Math.min(next.length, target))
  next.splice(target, 0, moved)
  return next
}

export interface XfSortableAxisRange {
  /** 当前项在排列方向上的起点（垂直取 top，横向取 left） */
  start: number
  /** 当前项在排列方向上的终点（垂直取 bottom，横向取 right） */
  end: number
}

/** 根据指针在排列方向上的位置实时计算目标索引 */
export function getDropIndex(ranges: XfSortableAxisRange[], current: number, pointer: number): number {
  let target = current
  for (let i = 0; i < ranges.length; i++) {
    if (i === current) continue
    const mid = (ranges[i].start + ranges[i].end) / 2
    if (i < current) {
      if (pointer < mid) {
        target = i
        break
      }
    } else if (pointer > mid) {
      target = i
    }
  }
  return target
}
