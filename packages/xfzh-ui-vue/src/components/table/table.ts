import type { XfSize } from '../../composables/useConfig'

export type XfTableAlign = 'left' | 'center' | 'right'
export type XfTableSortOrder = 'ascend' | 'descend'
export type XfTableSelectionType = 'checkbox' | 'radio'
export type XfTableColumnType = 'action' | 'index' | 'expand' | 'selection'

export type XfTableRow = Record<string, unknown>
export type XfTableKey = string | number

export interface XfTableAction {
  key?: string
  icon: string
  label: string
  type?: 'default' | 'danger'
  disabled?: boolean | ((row: XfTableRow, index: number) => boolean)
  hidden?: boolean | ((row: XfTableRow, index: number) => boolean)
  onClick?: (row: XfTableRow, index: number) => void
}

export interface XfTableFilterOption {
  text: string
  value: string | number | boolean
}

export interface XfTableSortState {
  key: string
  order: XfTableSortOrder | null
}

export interface XfTablePagination {
  current?: number
  pageSize?: number
  total?: number
  pageSizeOptions?: number[]
  showSizeChanger?: boolean
  showQuickJumper?: boolean
  showTotal?: boolean
  hideOnSinglePage?: boolean
  simple?: boolean
  disabled?: boolean
}

export interface XfTableSpan {
  rowspan: number
  colspan: number
}

export interface XfTableColumn {
  key: string
  title?: string
  dataIndex?: string
  width?: number | string
  minWidth?: number | string
  align?: XfTableAlign
  headerAlign?: XfTableAlign
  ellipsis?: boolean
  hidden?: boolean
  hideable?: boolean
  fixed?: boolean | 'left' | 'right'
  type?: XfTableColumnType
  children?: XfTableColumn[]
  formatter?: (value: unknown, row: XfTableRow, index: number) => string
  sortable?: boolean | 'custom'
  sorter?: boolean | ((a: XfTableRow, b: XfTableRow) => number)
  sortOrder?: XfTableSortOrder | null
  defaultSortOrder?: XfTableSortOrder | null
  sortDirections?: XfTableSortOrder[]
  filters?: XfTableFilterOption[]
  filterMultiple?: boolean
  filterMethod?: (value: unknown, row: XfTableRow, column: XfTableColumn) => boolean
  onFilter?: (value: unknown, row: XfTableRow) => boolean
  filteredValue?: Array<string | number | boolean>
  defaultFilteredValue?: Array<string | number | boolean>
  selectable?: (row: XfTableRow, index: number) => boolean
  resizable?: boolean
  showOverflowTooltip?: boolean
  actions?: XfTableAction[]
}

export interface XfTableHeaderCell {
  column: XfTableColumn
  colSpan: number
  rowSpan: number
  isLeaf: boolean
}

export interface XfTableFlatRow {
  row: XfTableRow
  key: XfTableKey
  depth: number
  hasChildren: boolean
  treeExpanded: boolean
  sourceIndex: number
}

export interface XfTableProps {
  columns?: XfTableColumn[]
  data?: XfTableRow[]
  rowKey?: string | ((row: XfTableRow, index: number) => XfTableKey)
  title?: string
  headerAlign?: XfTableAlign
  align?: XfTableAlign
  stripe?: boolean
  borderHorizontal?: boolean
  borderVertical?: boolean
  selection?: boolean
  selectionType?: XfTableSelectionType
  selectedKeys?: XfTableKey[]
  reserveSelection?: boolean
  hideSelectAll?: boolean
  selectable?: (row: XfTableRow, index: number) => boolean
  actionFixed?: boolean
  actions?: XfTableAction[]
  toolbar?: boolean
  showRefresh?: boolean
  showFullscreen?: boolean
  showColumnSetting?: boolean
  loading?: boolean
  emptyText?: string
  size?: XfSize
  height?: number | string
  maxHeight?: number | string
  scrollX?: number | string
  sticky?: boolean
  showHeader?: boolean
  highlightCurrentRow?: boolean
  currentRowKey?: XfTableKey
  defaultSort?: XfTableSortState
  expandable?: boolean
  expandedKeys?: XfTableKey[]
  treeExpandedKeys?: XfTableKey[]
  defaultExpandAll?: boolean
  expandRowByClick?: boolean
  rowExpandable?: (row: XfTableRow) => boolean
  indentSize?: number
  childrenColumnName?: string
  virtual?: boolean
  rowHeight?: number
  showSummary?: boolean
  sumText?: string
  summaryMethod?: (param: { columns: XfTableColumn[]; data: XfTableRow[] }) => Array<string | number>
  spanMethod?: (param: {
    row: XfTableRow
    column: XfTableColumn
    rowIndex: number
    columnIndex: number
  }) => [number, number] | XfTableSpan | undefined
  pagination?: boolean | XfTablePagination
  rowClassName?: string | ((row: XfTableRow, index: number) => string)
  showOverflowTooltip?: boolean
}
