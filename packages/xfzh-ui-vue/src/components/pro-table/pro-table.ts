import type { XfTableColumn, XfTableRow, XfTableSortState } from '../table/table'
import type { XfQueryField } from '../query-filter/query-filter'

export interface XfProTableParams {
  /** 搜索区当前条件（已去掉空值） */
  query: Record<string, unknown>
  page: number
  pageSize: number
  sorter: XfTableSortState | null
  filters: Record<string, Array<string | number | boolean>>
}

export interface XfProTableResult {
  data: XfTableRow[]
  total: number
}

export interface XfProTableProps {
  /** 搜索字段 */
  fields?: XfQueryField[]
  /** 表格列 */
  columns?: XfTableColumn[]
  /** 服务端数据请求：传它就由组件托管分页、加载与请求时机 */
  request?: (params: XfProTableParams) => Promise<XfProTableResult> | XfProTableResult
  /** 静态数据：不传 request 时直接展示 */
  data?: XfTableRow[]
  /** 静态数据模式下的总条数（默认 data.length） */
  total?: number
  /** 表格标题 */
  title?: string
  rowKey?: string | ((row: XfTableRow, index: number) => string | number)
  /** 初始每页条数 */
  defaultPageSize?: number
  /** 是否显示搜索区，默认 true */
  searchable?: boolean
  /** 搜索区配置 */
  queryProps?: Record<string, unknown>
  /** 透传给表格的其它属性 */
  tableProps?: Record<string, unknown>
  /** 渲染前对请求结果再做一次变换 */
  transform?: (data: XfTableRow[]) => XfTableRow[]
}

export function createInitialProQuery(fields: XfQueryField[]): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const field of fields) {
    if (field.defaultValue !== undefined) out[field.name] = field.defaultValue
    else if (field.type === 'daterange') out[field.name] = []
    else if (field.type === 'select' && field.multiple) out[field.name] = []
    else out[field.name] = ''
  }
  return out
}

export function normalizeResult(result: XfProTableResult | XfTableRow[] | undefined): XfProTableResult {
  if (!result) return { data: [], total: 0 }
  if (Array.isArray(result)) return { data: result, total: result.length }
  return { data: result.data ?? [], total: result.total ?? (result.data?.length ?? 0) }
}
