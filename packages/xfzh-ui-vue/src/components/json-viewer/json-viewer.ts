import { inject, type InjectionKey, type Ref } from 'vue'

export interface XfJsonViewerProps {
  /** 要展示的 JSON 值（对象、数组或原始值）或 JSON 字符串 */
  data?: unknown
  /** 根节点名称 */
  rootName?: string
  /** 默认展开层级，0 只显示第一层，Infinity 全部展开 */
  defaultExpandDepth?: number
  /** 显示复制按钮 */
  copyable?: boolean
  /** 显示对象/数组的子项数量 */
  showCount?: boolean
  /** 字符串最大显示长度，超出加省略号 */
  maxStringLength?: number
  /** 初始是否折叠全部 */
  defaultCollapsed?: boolean
  /** 是否显示顶部工具栏 */
  showToolbar?: boolean
  /** 空值占位 */
  emptyText?: string
}

export interface XfJsonTreeState {
  version: Ref<number>
  action: Ref<'expand' | 'collapse'>
}

export const jsonTreeStateKey: InjectionKey<XfJsonTreeState> = Symbol('xf-json-tree-state')

export function useJsonTreeState(): XfJsonTreeState | null {
  return inject(jsonTreeStateKey, null)
}

export function parseJsonInput(input: unknown): { value: unknown; error: string | null } {
  if (typeof input !== 'string') return { value: input, error: null }
  const trimmed = input.trim()
  if (!trimmed) return { value: undefined, error: null }
  // 非 JSON 字符串就当普通字符串展示，避免误报
  if (!/^[[{"\-\d]|^true$|^false$|^null$/.test(trimmed)) return { value: input, error: null }
  try {
    return { value: JSON.parse(trimmed), error: null }
  } catch {
    return { value: input, error: null }
  }
}

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && !(value instanceof Date)
}

export function jsonTypeOf(value: unknown): 'object' | 'array' | 'string' | 'number' | 'boolean' | 'null' | 'undefined' {
  if (value === null) return 'null'
  if (value === undefined) return 'undefined'
  if (Array.isArray(value)) return 'array'
  if (isPlainObject(value) || value instanceof Date) return 'object'
  return typeof value as 'string' | 'number' | 'boolean'
}

export function childEntries(value: unknown): Array<[string, unknown]> {
  if (Array.isArray(value)) return value.map((item, index) => [String(index), item])
  if (value instanceof Date) return [['time', value.toISOString()]]
  if (isPlainObject(value)) return Object.entries(value)
  return []
}

export function childCount(value: unknown): number {
  return childEntries(value).length
}

/** 路径片段用点号或方括号拼接，方便复制或定位 */
export function joinPath(parent: string, key: string, isArray: boolean): string {
  if (!parent) return isArray ? `[${key}]` : key
  return isArray ? `${parent}[${key}]` : `${parent}.${key}`
}

export function formatPrimitive(value: unknown): string {
  if (value === null) return 'null'
  if (value === undefined) return 'undefined'
  if (typeof value === 'string') return JSON.stringify(value)
  if (value instanceof Date) return JSON.stringify(value.toISOString())
  return String(value)
}

export function prettyValue(value: unknown): string {
  try {
    return typeof value === 'string' ? value : JSON.stringify(value, null, 2)
  } catch {
    return String(value)
  }
}
