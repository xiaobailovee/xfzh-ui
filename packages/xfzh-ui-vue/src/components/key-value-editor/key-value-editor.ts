export interface XfKeyValueItem {
  key: string
  value: string
  disabled?: boolean
}

export interface XfKeyValueEditorProps {
  /** 键值对列表，支持 v-model */
  modelValue?: XfKeyValueItem[]
  /** 键输入占位 */
  keyPlaceholder?: string
  /** 值输入占位 */
  valuePlaceholder?: string
  /** 是否可编辑 */
  disabled?: boolean
  /** 是否可添加新行 */
  addable?: boolean
  /** 是否可删除行 */
  removable?: boolean
  /** 添加按钮文案 */
  addText?: string
  /** 最多行数，0 不限制 */
  max?: number
  /** 键重复检查 */
  uniqueKeys?: boolean
  /** 空状态文案 */
  emptyText?: string
}

/** 保证被编辑列表始终有至少一行可输入（非 disabled 时） */
export interface XfKeyValueRow extends XfKeyValueItem {
  id: number
}

export function toRows(list: XfKeyValueItem[] | undefined, seed = 0): XfKeyValueRow[] {
  return (list ?? []).map((item, index) => ({
    id: seed + index,
    key: item.key ?? '',
    value: item.value ?? '',
    disabled: item.disabled,
  }))
}

export function stripRows(rows: XfKeyValueRow[]): XfKeyValueItem[] {
  return rows.map((row) => {
    const item: XfKeyValueItem = { key: row.key, value: row.value }
    if (row.disabled) item.disabled = true
    return item
  })
}

/** 找出重复的键（忽略空键），返回出现次数大于 1 的键集合 */
export function duplicateKeys(list: XfKeyValueItem[]): Set<string> {
  const seen = new Set<string>()
  const dup = new Set<string>()
  for (const item of list) {
    const key = item.key.trim()
    if (!key) continue
    if (seen.has(key)) dup.add(key)
    seen.add(key)
  }
  return dup
}

/** 转成纯对象，重复键取最后一项 */
export function toKeyValueObject(list: XfKeyValueItem[]): Record<string, string> {
  const out: Record<string, string> = {}
  for (const item of list) {
    const key = item.key.trim()
    if (!key) continue
    out[key] = item.value
  }
  return out
}

/** 从对象生成编辑列表 */
export function fromKeyValueObject(source: Record<string, string>): XfKeyValueItem[] {
  return Object.entries(source).map(([key, value]) => ({ key, value }))
}
