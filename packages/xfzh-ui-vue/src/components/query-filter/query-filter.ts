export type XfQueryFieldType = 'input' | 'select' | 'date' | 'daterange' | 'number' | 'custom'

export interface XfQueryFieldOption {
  label: string
  value: string | number | boolean
  disabled?: boolean
}

export interface XfQueryField {
  /** 字段名，对应模型里的键 */
  name: string
  /** 标签文案 */
  label?: string
  /** 控件类型，默认 input */
  type?: XfQueryFieldType
  /** 占位文案 */
  placeholder?: string
  /** select 可选项 */
  options?: XfQueryFieldOption[]
  /** 默认值，重置时恢复 */
  defaultValue?: unknown
  /** 栅格占用的列数，默认 1 */
  span?: number
  /** 在折叠状态下仍显示 */
  alwaysShow?: boolean
  /** 日期格式 */
  valueFormat?: string
  /** select 是否可搜索 */
  filterable?: boolean
  /** 是否多选（目前用于 select） */
  multiple?: boolean
}

export interface XfQueryFilterProps {
  /** 查询参数对象，支持 v-model */
  modelValue?: Record<string, unknown>
  /** 字段配置 */
  fields?: XfQueryField[]
  /** 每行列数，默认 4 */
  columns?: number
  /** 折叠状态下显示的行数，默认 1 */
  defaultCollapsedRows?: number
  /** 是否可折叠，默认 true */
  collapsible?: boolean
  /** 默认折叠 */
  defaultCollapsed?: boolean
  /** 显示重置按钮，默认 true */
  showReset?: boolean
  /** 加载中，禁用按钮 */
  loading?: boolean
  /** 标签宽度 */
  labelWidth?: number | string
}

export function defaultQueryValue(field: XfQueryField): unknown {
  if (field.defaultValue !== undefined) return field.defaultValue
  if (field.type === 'daterange') return []
  if (field.type === 'select' && field.multiple) return []
  return ''
}

export function buildQueryDefaults(fields: XfQueryField[]): Record<string, unknown> {
  const model: Record<string, unknown> = {}
  for (const field of fields) model[field.name] = defaultQueryValue(field)
  return model
}

/** 按当前折叠行数筛出应渲染的字段，alwaysShow 字段始终保留 */
export function visibleQueryFields(fields: XfQueryField[], columns: number, rows: number): XfQueryField[] {
  const limit = Math.max(1, columns) * Math.max(1, rows)
  let used = 0
  const out: XfQueryField[] = []
  for (const field of fields) {
    const span = Math.max(1, Math.min(Math.max(1, columns), field.span ?? 1))
    if (field.alwaysShow) {
      out.push(field)
      continue
    }
    if (used + span > limit) continue
    used += span
    out.push(field)
  }
  return out
}

export function toCssSize(value: number | string | undefined, fallback: string): string {
  if (value == null || value === '') return fallback
  return typeof value === 'number' ? `${value}px` : String(value)
}

/** 清理空值，得到实际要提交的查询参数 */
export function compactQuery(model: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(model)) {
    if (value === '' || value === undefined || value === null) continue
    if (Array.isArray(value) && value.length === 0) continue
    out[key] = value
  }
  return out
}
