import type {
  XfTableColumn,
  XfTableFilterOption,
  XfTableFlatRow,
  XfTableHeaderCell,
  XfTableKey,
  XfTableRow,
  XfTableSortOrder,
  XfTableSortState,
  XfTableSpan,
} from './table'

export function toCss(value?: number | string) {
  if (value == null) return undefined
  return typeof value === 'number' ? `${value}px` : value
}

export function parseWidth(value?: number | string) {
  if (typeof value === 'number') return value
  if (typeof value === 'string') {
    const n = Number.parseFloat(value)
    return Number.isFinite(n) ? n : 0
  }
  return 0
}

export function getByPath(row: XfTableRow, path?: string) {
  if (!path) return undefined
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in acc) {
      return (acc as Record<string, unknown>)[key]
    }
    return undefined
  }, row)
}

export function leafColumns(columns: XfTableColumn[]): XfTableColumn[] {
  const result: XfTableColumn[] = []
  for (const col of columns) {
    if (col.children?.length) result.push(...leafColumns(col.children))
    else result.push(col)
  }
  return result
}

function leafCount(col: XfTableColumn): number {
  if (!col.children?.length) return 1
  return col.children.reduce((sum, child) => sum + leafCount(child), 0)
}

function depthOf(columns: XfTableColumn[]): number {
  return columns.reduce((max, col) => {
    if (!col.children?.length) return Math.max(max, 1)
    return Math.max(max, 1 + depthOf(col.children))
  }, 0)
}

export function headerRows(columns: XfTableColumn[]): XfTableHeaderCell[][] {
  const depth = Math.max(1, depthOf(columns))
  const rows: XfTableHeaderCell[][] = Array.from({ length: depth }, () => [])

  function walk(cols: XfTableColumn[], level: number) {
    for (const col of cols) {
      const isLeaf = !col.children?.length
      rows[level].push({
        column: col,
        colSpan: leafCount(col),
        rowSpan: isLeaf ? depth - level : 1,
        isLeaf,
      })
      if (!isLeaf) walk(col.children!, level + 1)
    }
  }

  walk(columns, 0)
  return rows
}

export function resolveFixed(fixed?: boolean | 'left' | 'right'): 'left' | 'right' | undefined {
  if (fixed === true || fixed === 'left') return 'left'
  if (fixed === 'right') return 'right'
  return undefined
}

export function compareValues(a: unknown, b: unknown) {
  if (a == null && b == null) return 0
  if (a == null) return -1
  if (b == null) return 1
  if (typeof a === 'number' && typeof b === 'number') return a - b
  return String(a).localeCompare(String(b), 'zh-CN', { numeric: true })
}

export function sortRows(
  rows: XfTableRow[],
  sort: XfTableSortState | null,
  columns: XfTableColumn[],
) {
  if (!sort?.order) return rows
  const column = columns.find((col) => col.key === sort.key)
  if (!column) return rows
  if (column.sortable === 'custom' || column.sorter === true) return rows
  const copy = [...rows]
  const dir = sort.order === 'ascend' ? 1 : -1
  copy.sort((left, right) => {
    if (typeof column.sorter === 'function') return column.sorter(left, right) * dir
    const path = column.dataIndex ?? column.key
    return compareValues(getByPath(left, path), getByPath(right, path)) * dir
  })
  return copy
}

function matchFilter(
  row: XfTableRow,
  column: XfTableColumn,
  values: Array<string | number | boolean>,
) {
  if (!values.length) return true
  if (column.filterMethod) return values.some((value) => column.filterMethod!(value, row, column))
  if (column.onFilter) return values.some((value) => column.onFilter!(value, row))
  const path = column.dataIndex ?? column.key
  const cell = getByPath(row, path)
  return values.some((value) => String(cell) === String(value))
}

export function filterRows(
  rows: XfTableRow[],
  active: Record<string, Array<string | number | boolean>>,
  columns: XfTableColumn[],
) {
  const entries = Object.entries(active).filter(([, values]) => values.length)
  if (!entries.length) return rows
  return rows.filter((row) =>
    entries.every(([key, values]) => {
      const column = columns.find((col) => col.key === key)
      if (!column) return true
      return matchFilter(row, column, values)
    }),
  )
}

export function collectTreeKeys(
  rows: XfTableRow[],
  options: {
    childrenKey: string
    getKey: (row: XfTableRow, index: number) => XfTableKey
  },
): XfTableKey[] {
  const keys: XfTableKey[] = []
  const startIndex = { value: 0 }

  function walk(list: XfTableRow[]) {
    for (const row of list) {
      const key = options.getKey(row, startIndex.value)
      startIndex.value += 1
      const children = row[options.childrenKey]
      const childList = Array.isArray(children) ? (children as XfTableRow[]) : []
      if (childList.length) {
        keys.push(key)
        walk(childList)
      }
    }
  }

  walk(rows)
  return keys
}

export function flattenTree(
  rows: XfTableRow[],
  options: {
    childrenKey: string
    expanded: Set<string>
    getKey: (row: XfTableRow, index: number) => XfTableKey
  },
  depth = 0,
  startIndex = { value: 0 },
): XfTableFlatRow[] {
  const result: XfTableFlatRow[] = []
  for (const row of rows) {
    const key = options.getKey(row, startIndex.value)
    const children = row[options.childrenKey]
    const list = Array.isArray(children) ? (children as XfTableRow[]) : []
    const hasChildren = list.length > 0
    const treeExpanded = hasChildren && options.expanded.has(String(key))
    result.push({
      row,
      key,
      depth,
      hasChildren,
      treeExpanded,
      sourceIndex: startIndex.value,
    })
    startIndex.value += 1
    if (hasChildren && treeExpanded) {
      result.push(...flattenTree(list, options, depth + 1, startIndex))
    }
  }
  return result
}

export function nextSortOrder(
  current: XfTableSortOrder | null,
  directions: XfTableSortOrder[],
): XfTableSortOrder | null {
  const cycle: Array<XfTableSortOrder | null> = [...directions, null]
  const i = cycle.findIndex((item) => item === current)
  return cycle[(i + 1) % cycle.length] ?? null
}

export function parseSpan(
  result: [number, number] | XfTableSpan | undefined,
): XfTableSpan {
  if (!result) return { rowspan: 1, colspan: 1 }
  if (Array.isArray(result)) return { rowspan: result[0] ?? 1, colspan: result[1] ?? 1 }
  return {
    rowspan: result.rowspan ?? 1,
    colspan: result.colspan ?? 1,
  }
}

export function numericSum(rows: XfTableRow[], column: XfTableColumn) {
  const path = column.dataIndex ?? column.key
  let sum = 0
  let has = false
  for (const row of rows) {
    const value = getByPath(row, path)
    if (typeof value === 'number' && Number.isFinite(value)) {
      sum += value
      has = true
    }
  }
  return has ? sum : ''
}

export function defaultSummary(
  columns: XfTableColumn[],
  rows: XfTableRow[],
  sumText: string,
) {
  return columns.map((col, index) => {
    if (index === 0) return sumText
    if (col.type) return ''
    const value = numericSum(rows, col)
    return value === '' ? '' : value
  })
}

export function uniqueFilterValues(options: XfTableFilterOption[] | undefined) {
  return (options ?? []).map((item) => item.value)
}

const ACTION_ICON_ALIAS: Record<string, string> = {
  edit: 'pencil',
  delete: 'trash',
  remove: 'trash',
  view: 'eye',
  preview: 'eye',
  add: 'plus',
  create: 'plus',
}

export function resolveActionIcon(name: string) {
  const kebab = name
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .toLowerCase()
  return ACTION_ICON_ALIAS[kebab] ?? kebab
}
