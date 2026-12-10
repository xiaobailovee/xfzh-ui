<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useSlots, watch } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import XfPagination from '../pagination/Pagination.vue'
import { mergePageSizes } from '../pagination/pagination-utils'
import XfTooltip from '../tooltip/Tooltip.vue'
import type {
  XfTableAction,
  XfTableAlign,
  XfTableColumn,
  XfTableFlatRow,
  XfTableHeaderCell,
  XfTableKey,
  XfTablePagination,
  XfTableProps,
  XfTableRow,
  XfTableSortOrder,
  XfTableSortState,
} from './table'
import {
  defaultSummary,
  filterRows,
  flattenTree,
  collectTreeKeys,
  getByPath,
  headerRows,
  leafColumns,
  nextSortOrder,
  parseSpan,
  parseWidth,
  resolveActionIcon,
  resolveFixed,
  sortRows,
  toCss,
} from './table-utils'

defineOptions({ name: 'XfTable' })

const ACTION_KEY = 'action'
const BUFFER = 6

const props = withDefaults(defineProps<XfTableProps>(), {
  columns: () => [],
  data: () => [],
  rowKey: 'id',
  headerAlign: 'center',
  align: 'center',
  stripe: false,
  borderHorizontal: true,
  borderVertical: false,
  selection: false,
  selectionType: 'checkbox',
  reserveSelection: false,
  hideSelectAll: false,
  actionFixed: false,
  actions: () => [],
  toolbar: true,
  showRefresh: true,
  showFullscreen: true,
  showColumnSetting: true,
  loading: false,
  emptyText: '暂无数据',
  showHeader: true,
  highlightCurrentRow: false,
  expandable: false,
  defaultExpandAll: false,
  expandRowByClick: false,
  indentSize: 16,
  childrenColumnName: 'children',
  virtual: false,
  showSummary: false,
  sumText: '合计',
  pagination: false,
  showOverflowTooltip: false,
})

const emit = defineEmits<{
  refresh: []
  'fullscreen-change': [value: boolean]
  'update:selectedKeys': [keys: XfTableKey[]]
  'update:expandedKeys': [keys: XfTableKey[]]
  'update:treeExpandedKeys': [keys: XfTableKey[]]
  'update:currentRowKey': [key: XfTableKey | undefined]
  select: [row: XfTableRow, selected: boolean]
  'select-all': [selected: boolean]
  'selection-change': [keys: XfTableKey[], rows: XfTableRow[]]
  'visible-change': [keys: string[]]
  'sort-change': [state: XfTableSortState]
  'filter-change': [filters: Record<string, Array<string | number | boolean>>]
  'expand-change': [row: XfTableRow, expanded: boolean]
  'current-change': [row: XfTableRow | undefined]
  'row-click': [row: XfTableRow, event: MouseEvent]
  'row-dblclick': [row: XfTableRow, event: MouseEvent]
  'row-contextmenu': [row: XfTableRow, event: MouseEvent]
  'cell-click': [row: XfTableRow, column: XfTableColumn | undefined, event: MouseEvent]
  'header-click': [column: XfTableColumn, event: MouseEvent]
  action: [action: XfTableAction, row: XfTableRow, index: number]
  change: [payload: {
    sorter: XfTableSortState | null
    filters: Record<string, Array<string | number | boolean>>
    pagination: { current: number; pageSize: number }
  }]
  'page-change': [current: number, pageSize: number]
}>()

const ns = useNamespace('table')
const config = useConfig()
const slots = useSlots()
const rootRef = ref<HTMLElement | null>(null)

const scrollerRef = ref<HTMLElement | null>(null)
const settingRef = ref<HTMLElement | null>(null)
const filterPanelRef = ref<HTMLElement | null>(null)
const panelOpen = ref(false)
const filterKey = ref<string | null>(null)
const filterPos = ref({ top: 0, left: 0 })
const fullscreen = ref(false)
const pingLeft = ref(false)
const pingRight = ref(false)
const innerSelected = ref<XfTableKey[]>([])
const innerExpanded = ref<XfTableKey[]>([])
const innerTreeExpanded = ref<XfTableKey[]>([])
const innerCurrent = ref<XfTableKey | undefined>()
const hiddenKeys = ref(new Set<string>())
const widthMap = ref<Record<string, number>>({})
const innerSort = ref<XfTableSortState | null>(props.defaultSort ?? null)
const innerFilters = ref<Record<string, Array<string | number | boolean>>>({})
const draftFilters = ref<Array<string | number | boolean>>([])
const innerPage = ref(1)
const innerPageSize = ref(10)
const scrollTop = ref(0)
const viewport = ref(0)

const size = computed(() => props.size ?? config.value.size)
const rowPx = computed(() => props.rowHeight ?? (size.value === 'sm' ? 36 : size.value === 'lg' ? 52 : 44))

const selected = computed({
  get: () => props.selectedKeys ?? innerSelected.value,
  set: (keys) => {
    innerSelected.value = keys
    emit('update:selectedKeys', keys)
    emit(
      'selection-change',
      keys,
      collectRows(props.data).filter((row, index) => keys.some((key) => String(key) === String(getRowKey(row, index)))),
    )
  },
})

const expanded = computed({
  get: () => props.expandedKeys ?? innerExpanded.value,
  set: (keys) => {
    innerExpanded.value = keys
    emit('update:expandedKeys', keys)
  },
})

const treeExpanded = computed({
  get: () => props.treeExpandedKeys ?? innerTreeExpanded.value,
  set: (keys) => {
    innerTreeExpanded.value = keys
    emit('update:treeExpandedKeys', keys)
  },
})

function isActionColumn(col: XfTableColumn) {
  return col.type === 'action' || col.key === ACTION_KEY
}

function isSpecial(col: XfTableColumn) {
  return Boolean(col.type) || isActionColumn(col)
}

const hasActionSlot = computed(() => Boolean(slots.action))
const hasActionConfig = computed(
  () => Boolean(props.actions.length) || props.columns.some((col) => Boolean(col.actions?.length)),
)
const hasExpandSlot = computed(() => Boolean(slots.expand) || props.expandable)

const resolvedColumns = computed<XfTableColumn[]>(() => {
  const cols = props.columns.map((col) => ({ ...col }))
  const hasAction = cols.some(isActionColumn)
  if ((hasActionSlot.value || hasActionConfig.value) && !hasAction) {
    const count = props.actions.length
    cols.push({
      key: ACTION_KEY,
      title: '操作',
      type: 'action',
      hideable: false,
      width: Math.max(88, count * 32 + 24),
    })
  }
  return cols.map((col) => {
    if (isActionColumn(col) && props.actionFixed) {
      return { ...col, fixed: 'right' as const, hideable: col.hideable ?? false }
    }
    return col
  })
})

watch(
  () => resolvedColumns.value.map((col) => `${col.key}:${col.hidden ? 1 : 0}`).join('|'),
  (signature, previous) => {
    if (signature === previous) return
    hiddenKeys.value = new Set(resolvedColumns.value.filter((col) => col.hidden).map((col) => col.key))
    const nextFilters: Record<string, Array<string | number | boolean>> = { ...innerFilters.value }
    for (const col of leafColumns(resolvedColumns.value)) {
      if (col.defaultFilteredValue) nextFilters[col.key] = [...col.defaultFilteredValue]
      if (col.defaultSortOrder && !innerSort.value) {
        innerSort.value = { key: col.key, order: col.defaultSortOrder }
      }
    }
    innerFilters.value = nextFilters
  },
  { immediate: true },
)

const visibleTree = computed(() =>
  resolvedColumns.value.filter((col) => {
    if (col.children?.length) return leafColumns([col]).some((leaf) => !hiddenKeys.value.has(leaf.key))
    return !hiddenKeys.value.has(col.key)
  }),
)

const visibleLeaves = computed(() =>
  leafColumns(visibleTree.value).filter((col) => !hiddenKeys.value.has(col.key)),
)

// The annotation breaks an inference cycle: read without it, the template's `cell` in
// `v-for="cell in row"` resolves back through this computed and lands on `any`.
const headerMatrix = computed<XfTableHeaderCell[][]>(() => headerRows(visibleTree.value))

const settingColumns = computed(() =>
  leafColumns(resolvedColumns.value).filter((col) => col.hideable !== false && !isActionColumn(col) && col.type !== 'expand'),
)

const selectionEnabled = computed(
  () => props.selection || resolvedColumns.value.some((col) => col.type === 'selection'),
)

const expandEnabled = computed(() => hasExpandSlot.value)

const extraCols = computed(() => (selectionEnabled.value ? 1 : 0) + (expandEnabled.value ? 1 : 0))

const colSpan = computed(() => visibleLeaves.value.length + extraCols.value)

const anyFixed = computed(() => visibleLeaves.value.some((col) => resolveFixed(col.fixed)))

const toolbarVisible = computed(
  () =>
    props.toolbar &&
    Boolean(
      props.title ||
        slots.toolbar ||
        props.showRefresh ||
        props.showFullscreen ||
        props.showColumnSetting,
    ),
)

const pager = computed<XfTablePagination | null>(() => {
  if (props.pagination === false) return null
  if (props.pagination === true) {
    return {
      current: innerPage.value,
      pageSize: innerPageSize.value,
      pageSizeOptions: mergePageSizes(undefined, innerPageSize.value),
      showSizeChanger: true,
    }
  }
  const pageSize = innerPageSize.value
  return {
    current: props.pagination.current ?? innerPage.value,
    pageSize,
    total: props.pagination.total,
    pageSizeOptions: mergePageSizes(props.pagination.pageSizeOptions, pageSize),
    showSizeChanger: props.pagination.showSizeChanger ?? true,
    showQuickJumper: props.pagination.showQuickJumper,
    showTotal: props.pagination.showTotal,
    hideOnSinglePage: props.pagination.hideOnSinglePage,
    simple: props.pagination.simple,
    disabled: props.pagination.disabled,
  }
})

watch(
  () => (typeof props.pagination === 'object' && props.pagination ? props.pagination.pageSize : undefined),
  (size) => {
    if (typeof size === 'number' && size > 0) innerPageSize.value = size
  },
  { immediate: true },
)

watch(
  () => (typeof props.pagination === 'object' && props.pagination ? props.pagination.current : undefined),
  (page) => {
    if (typeof page === 'number' && page > 0) innerPage.value = page
  },
)

const currentPage = computed(() => pager.value?.current ?? 1)
const pageSize = computed(() => pager.value?.pageSize ?? 10)

const sortState = computed<XfTableSortState | null>(() => {
  const controlled = visibleLeaves.value.find((col) => col.sortOrder !== undefined)
  if (controlled) return { key: controlled.key, order: controlled.sortOrder ?? null }
  return innerSort.value
})

const activeFilters = computed(() => {
  const next: Record<string, Array<string | number | boolean>> = { ...innerFilters.value }
  for (const col of visibleLeaves.value) {
    if (col.filteredValue) next[col.key] = col.filteredValue
  }
  return next
})

function getRowKey(row: XfTableRow, index: number): XfTableKey {
  if (typeof props.rowKey === 'function') return props.rowKey(row, index)
  const value = row[props.rowKey]
  if (typeof value === 'string' || typeof value === 'number') return value
  return index
}

function collectRows(rows: XfTableRow[]): XfTableRow[] {
  const key = props.childrenColumnName
  const result: XfTableRow[] = []
  for (const row of rows) {
    result.push(row)
    const children = row[key]
    if (Array.isArray(children) && children.length) result.push(...collectRows(children as XfTableRow[]))
  }
  return result
}

const processed = computed(() => {
  const leaves = leafColumns(resolvedColumns.value)
  const filtered = filterRows(props.data, activeFilters.value, leaves)
  return sortRows(filtered, sortState.value, leaves)
})

const serverPaging = computed(() => typeof pager.value?.total === 'number')

const paged = computed(() => {
  if (!pager.value || serverPaging.value) return processed.value
  const start = (currentPage.value - 1) * pageSize.value
  return processed.value.slice(start, start + pageSize.value)
})

const total = computed(() => pager.value?.total ?? processed.value.length)

const pageCount = computed(() => Math.max(1, Math.ceil(total.value / pageSize.value)))

const treeSet = computed(() => new Set(treeExpanded.value.map(String)))

const flatRows = computed<XfTableFlatRow[]>(() =>
  flattenTree(paged.value, {
    childrenKey: props.childrenColumnName,
    expanded: treeSet.value,
    getKey: getRowKey,
  }),
)

function treeCount(rows: XfTableRow[]): number {
  let count = 0
  for (const row of rows) {
    count += 1
    const children = row[props.childrenColumnName]
    if (Array.isArray(children)) count += treeCount(children as XfTableRow[])
  }
  return count
}

watch(
  () => [props.defaultExpandAll, props.treeExpandedKeys !== undefined, props.childrenColumnName, treeCount(props.data)] as const,
  () => {
    if (props.treeExpandedKeys !== undefined || !props.defaultExpandAll) return
    treeExpanded.value = collectTreeKeys(props.data, {
      childrenKey: props.childrenColumnName,
      getKey: getRowKey,
    })
  },
  { immediate: true },
)

const virtualOn = computed(() => props.virtual && Boolean(props.height || props.maxHeight || viewport.value))

const virtualRange = computed(() => {
  const totalRows = flatRows.value.length
  if (!virtualOn.value) return { start: 0, end: totalRows, padTop: 0, padBottom: 0 }
  const start = Math.max(0, Math.floor(scrollTop.value / rowPx.value) - BUFFER)
  const visible = Math.ceil((viewport.value || parseWidth(props.height) || 400) / rowPx.value) + BUFFER * 2
  const end = Math.min(totalRows, start + visible)
  return {
    start,
    end,
    padTop: start * rowPx.value,
    padBottom: Math.max(0, (totalRows - end) * rowPx.value),
  }
})

const viewRows = computed(() =>
  virtualOn.value ? flatRows.value.slice(virtualRange.value.start, virtualRange.value.end) : flatRows.value,
)

function columnWidth(col: XfTableColumn) {
  return widthMap.value[col.key] ?? parseWidth(col.width) ?? (isActionColumn(col) ? 140 : 0)
}

function selectionFixed() {
  return anyFixed.value ? 'left' : undefined
}

function expandFixed() {
  return anyFixed.value ? 'left' : undefined
}

const offsetMap = computed(() => {
  const lefts: Record<string, number> = {}
  const rights: Record<string, number> = {}
  let left = 0
  if (selectionEnabled.value && selectionFixed() === 'left') {
    lefts['__selection'] = left
    left += 48
  }
  if (expandEnabled.value && expandFixed() === 'left') {
    lefts['__expand'] = left
    left += 40
  }
  for (const col of visibleLeaves.value) {
    if (resolveFixed(col.fixed) === 'left') {
      lefts[col.key] = left
      left += columnWidth(col) || 120
    }
  }
  let right = 0
  for (const col of [...visibleLeaves.value].reverse()) {
    if (resolveFixed(col.fixed) === 'right') {
      rights[col.key] = right
      right += columnWidth(col) || 120
    }
  }
  return { lefts, rights }
})

function stickyStyle(col: XfTableColumn | { key: string; fixed?: boolean | 'left' | 'right'; width?: number | string }) {
  const side = resolveFixed(col.fixed)
  if (!side) return undefined
  if (side === 'left') return { left: `${offsetMap.value.lefts[col.key] ?? 0}px` }
  return { right: `${offsetMap.value.rights[col.key] ?? 0}px` }
}

function columnStyle(col: XfTableColumn) {
  const width = toCss(widthMap.value[col.key] ?? col.width)
  const minWidth = toCss(col.minWidth ?? col.width)
  return {
    width,
    minWidth,
    ...stickyStyle(col),
  }
}

function headerAlign(col: XfTableColumn): XfTableAlign {
  return col.headerAlign ?? props.headerAlign
}

function bodyAlign(col: XfTableColumn): XfTableAlign {
  return col.align ?? props.align
}

function cellClass(col: XfTableColumn, align: XfTableAlign) {
  const side = resolveFixed(col.fixed)
  return [
    ns.e('cell'),
    ns.em('cell', align),
    ns.is('ellipsis', Boolean(col.ellipsis)),
    ns.is('fixed-left', side === 'left'),
    ns.is('fixed-right', side === 'right'),
    ns.is('action', isActionColumn(col)),
  ]
}

function specialClass(side: 'left' | 'right' | undefined, extra?: string) {
  return [
    ns.e('cell'),
    ns.em('cell', 'center'),
    extra,
    ns.is('fixed-left', side === 'left'),
    ns.is('fixed-right', side === 'right'),
  ]
}

function displayValue(row: XfTableRow, col: XfTableColumn, index: number) {
  if (col.type === 'index') return index + 1
  if (isSpecial(col) && col.type !== undefined && col.type !== 'action') return ''
  const value = getByPath(row, col.dataIndex ?? col.key)
  if (col.formatter) return col.formatter(value, row, index)
  if (value == null) return ''
  return String(value)
}

function useTooltip(col: XfTableColumn) {
  if (isActionColumn(col)) return false
  return Boolean(col.ellipsis && (col.showOverflowTooltip ?? props.showOverflowTooltip))
}

function columnActions(col: XfTableColumn) {
  if (col.actions?.length) return col.actions
  if (isActionColumn(col) && props.actions.length) return props.actions
  return []
}

function visibleRowActions(col: XfTableColumn, row: XfTableRow, index: number) {
  return columnActions(col).filter((act) => {
    if (typeof act.hidden === 'function') return !act.hidden(row, index)
    return !act.hidden
  })
}

function isActionDisabled(act: XfTableAction, row: XfTableRow, index: number) {
  if (typeof act.disabled === 'function') return act.disabled(row, index)
  return Boolean(act.disabled)
}

function actionItemKey(act: XfTableAction) {
  return act.key ?? resolveActionIcon(act.icon)
}

function onActionClick(act: XfTableAction, row: XfTableRow, index: number) {
  if (isActionDisabled(act, row, index)) return
  act.onClick?.(row, index)
  emit('action', act, row, index)
}

const currentKey = computed(() => props.currentRowKey ?? innerCurrent.value)

function isCurrent(item: XfTableFlatRow) {
  return currentKey.value != null && String(currentKey.value) === String(item.key)
}

function isSelectedKey(key: XfTableKey) {
  return selected.value.some((item) => String(item) === String(key))
}

function canSelect(row: XfTableRow, index: number) {
  if (props.selectable) return props.selectable(row, index)
  return true
}

const pageKeys = computed(() =>
  flatRows.value.filter((item) => canSelect(item.row, item.sourceIndex)).map((item) => item.key),
)

const allSelected = computed(
  () => pageKeys.value.length > 0 && pageKeys.value.every((key) => isSelectedKey(key)),
)

const partialSelected = computed(
  () => !allSelected.value && pageKeys.value.some((key) => isSelectedKey(key)),
)

function emitChange() {
  emit('change', {
    sorter: sortState.value,
    filters: activeFilters.value,
    pagination: { current: currentPage.value, pageSize: pageSize.value },
  })
}

function toggleRow(row: XfTableRow, index: number, checked: boolean) {
  if (!canSelect(row, index)) return
  const key = getRowKey(row, index)
  if (props.selectionType === 'radio') {
    selected.value = checked ? [key] : []
  } else if (checked) {
    if (!isSelectedKey(key)) selected.value = [...selected.value, key]
  } else {
    selected.value = selected.value.filter((item) => String(item) !== String(key))
  }
  emit('select', row, checked)
}

function toggleAll(checked: boolean) {
  if (props.selectionType === 'radio') return
  if (checked) {
    const merged = new Set(selected.value.map(String))
    const keys = [...selected.value]
    for (const key of pageKeys.value) {
      if (!merged.has(String(key))) keys.push(key)
    }
    selected.value = keys
  } else if (props.reserveSelection) {
    const drop = new Set(pageKeys.value.map(String))
    selected.value = selected.value.filter((key) => !drop.has(String(key)))
  } else {
    selected.value = []
  }
  emit('select-all', checked)
}

function visibleCount() {
  return settingColumns.value.filter((col) => !hiddenKeys.value.has(col.key)).length
}

function toggleColumn(key: string, checked: boolean) {
  const next = new Set(hiddenKeys.value)
  if (checked) next.delete(key)
  else {
    if (visibleCount() <= 1) return
    next.add(key)
  }
  hiddenKeys.value = next
  emit(
    'visible-change',
    leafColumns(resolvedColumns.value)
      .filter((col) => !next.has(col.key))
      .map((col) => col.key),
  )
}

function isColumnChecked(key: string) {
  return !hiddenKeys.value.has(key)
}

function isColumnLocked(key: string) {
  return isColumnChecked(key) && visibleCount() <= 1
}

function cycleSort(col: XfTableColumn) {
  if (!col.sortable && !col.sorter) return
  const directions = col.sortDirections ?? (['ascend', 'descend'] as XfTableSortOrder[])
  const current = sortState.value?.key === col.key ? sortState.value.order : null
  const order = nextSortOrder(current, directions)
  innerSort.value = { key: col.key, order }
  emit('sort-change', innerSort.value)
  emitChange()
}

function sortActive(col: XfTableColumn, order: XfTableSortOrder) {
  return sortState.value?.key === col.key && sortState.value.order === order
}

const filterColumn = computed(() => visibleLeaves.value.find((col) => col.key === filterKey.value))

function placeFilter(event: MouseEvent) {
  const root = rootRef.value
  const btn = event.currentTarget as HTMLElement
  if (!root || !btn) return
  const r = root.getBoundingClientRect()
  const b = btn.getBoundingClientRect()
  const width = 168
  filterPos.value = {
    top: b.bottom - r.top + 6,
    left: Math.max(8, Math.min(b.right - r.left - width, r.width - width - 8)),
  }
}

function openFilter(col: XfTableColumn, event: MouseEvent) {
  const next = filterKey.value === col.key ? null : col.key
  filterKey.value = next
  draftFilters.value = [...(activeFilters.value[col.key] ?? [])]
  panelOpen.value = false
  if (next) placeFilter(event)
}

function applyFilter(col: XfTableColumn) {
  innerFilters.value = { ...innerFilters.value, [col.key]: [...draftFilters.value] }
  filterKey.value = null
  innerPage.value = 1
  emit('filter-change', innerFilters.value)
  emitChange()
}

function resetFilter(col: XfTableColumn) {
  draftFilters.value = []
  const next = { ...innerFilters.value }
  delete next[col.key]
  innerFilters.value = next
  filterKey.value = null
  innerPage.value = 1
  emit('filter-change', innerFilters.value)
  emitChange()
}

function toggleDraft(value: string | number | boolean, multiple: boolean) {
  if (!multiple) {
    draftFilters.value = draftFilters.value.includes(value) ? [] : [value]
    return
  }
  if (draftFilters.value.includes(value)) {
    draftFilters.value = draftFilters.value.filter((item) => item !== value)
  } else {
    draftFilters.value = [...draftFilters.value, value]
  }
}

function isExpanded(key: XfTableKey) {
  return expanded.value.some((item) => String(item) === String(key))
}

function rowCanExpand(row: XfTableRow) {
  if (!expandEnabled.value) return false
  return props.rowExpandable ? props.rowExpandable(row) : true
}

function toggleExpand(row: XfTableRow, index: number) {
  if (!rowCanExpand(row)) return
  const key = getRowKey(row, index)
  const next = isExpanded(key)
  expanded.value = next ? expanded.value.filter((item) => String(item) !== String(key)) : [...expanded.value, key]
  emit('expand-change', row, !next)
}

function toggleTree(item: XfTableFlatRow) {
  if (!item.hasChildren) return
  const on = treeSet.value.has(String(item.key))
  treeExpanded.value = on
    ? treeExpanded.value.filter((key) => String(key) !== String(item.key))
    : [...treeExpanded.value, item.key]
}

function setCurrent(row: XfTableRow | undefined, index = 0) {
  const key = row ? getRowKey(row, index) : undefined
  innerCurrent.value = key
  emit('update:currentRowKey', key)
  emit('current-change', row)
}

function onRowClick(item: XfTableFlatRow, event: MouseEvent) {
  emit('row-click', item.row, event)
  if (props.highlightCurrentRow) setCurrent(item.row, item.sourceIndex)
  if (props.expandRowByClick) toggleExpand(item.row, item.sourceIndex)
}

const firstTreeKey = computed(() => visibleLeaves.value.find((col) => !isSpecial(col))?.key)

function summaryCells() {
  const cols = visibleLeaves.value
  if (props.summaryMethod) return props.summaryMethod({ columns: cols, data: processed.value })
  return defaultSummary(cols, processed.value, props.sumText)
}

function spanOf(row: XfTableRow, col: XfTableColumn, rowIndex: number, columnIndex: number) {
  if (!props.spanMethod) return { rowspan: 1, colspan: 1 }
  return parseSpan(props.spanMethod({ row, column: col, rowIndex, columnIndex }))
}

function dataColumnIndex(index: number) {
  return extraCols.value + index
}

function onRefresh() {
  emit('refresh')
}

function onFullscreenChange() {
  fullscreen.value = document.fullscreenElement === rootRef.value
  emit('fullscreen-change', fullscreen.value)
}

async function toggleFullscreen() {
  const el = rootRef.value
  if (!el) return
  try {
    if (document.fullscreenElement === el) await document.exitFullscreen?.()
    else if (el.requestFullscreen) await el.requestFullscreen()
  } catch {
    /* ignore */
  }
}

function updatePing() {
  const el = scrollerRef.value
  if (!el) {
    pingLeft.value = false
    pingRight.value = false
    return
  }
  pingLeft.value = el.scrollLeft > 1
  pingRight.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1
  scrollTop.value = el.scrollTop
  viewport.value = el.clientHeight
}

function onScrollerScroll() {
  if (filterKey.value) filterKey.value = null
  updatePing()
}

function onDocPointer(event: MouseEvent) {
  const target = event.target as Node
  if (panelOpen.value && settingRef.value && !settingRef.value.contains(target)) panelOpen.value = false
  if (filterKey.value) {
    const wrap = rootRef.value?.querySelector(`[data-filter-key="${filterKey.value}"]`)
    const panel = filterPanelRef.value
    const insideTrigger = Boolean(wrap?.contains(target))
    const insidePanel = Boolean(panel?.contains(target))
    if (!insideTrigger && !insidePanel) filterKey.value = null
  }
}

function onDocKey(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    panelOpen.value = false
    filterKey.value = null
  }
}

function goPage(page: number) {
  const next = Math.min(pageCount.value, Math.max(1, page))
  innerPage.value = next
  emit('page-change', next, pageSize.value)
  emitChange()
  scrollerRef.value?.scrollTo({ top: 0 })
}

function onPagerChange(page: number, sizeValue: number) {
  innerPageSize.value = sizeValue
  innerPage.value = page
  emit('page-change', page, sizeValue)
  emitChange()
  scrollerRef.value?.scrollTo({ top: 0 })
}

let dragging: { key: string; startX: number; startW: number } | null = null

function onResizeStart(col: XfTableColumn, event: MouseEvent) {
  if (col.resizable === false) return
  event.preventDefault()
  dragging = {
    key: col.key,
    startX: event.clientX,
    startW: columnWidth(col) || (event.currentTarget as HTMLElement).parentElement?.offsetWidth || 120,
  }
  window.addEventListener('mousemove', onResizeMove)
  window.addEventListener('mouseup', onResizeEnd)
}

function onResizeMove(event: MouseEvent) {
  if (!dragging) return
  const next = Math.max(48, dragging.startW + event.clientX - dragging.startX)
  widthMap.value = { ...widthMap.value, [dragging.key]: next }
}

function onResizeEnd() {
  dragging = null
  window.removeEventListener('mousemove', onResizeMove)
  window.removeEventListener('mouseup', onResizeEnd)
  nextTick(updatePing)
}

const scrollerStyle = computed(() => ({
  height: toCss(props.height),
  maxHeight: toCss(props.maxHeight),
  '--xf-table-row-height': `${rowPx.value}px`,
}))

const tableStyle = computed(() => ({
  minWidth: toCss(props.scrollX) ?? 'max-content',
  width: '100%',
}))

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('stripe', props.stripe),
  ns.is('border-h', props.borderHorizontal),
  ns.is('border-v', props.borderVertical),
  ns.is('ping-left', pingLeft.value),
  ns.is('ping-right', pingRight.value),
  ns.is('virtual', virtualOn.value),
  ns.is('sticky', props.sticky || Boolean(props.height || props.maxHeight)),
])

watch(currentPage, (page) => {
  if (page > pageCount.value) goPage(pageCount.value)
})

onMounted(() => {
  document.addEventListener('mousedown', onDocPointer)
  document.addEventListener('keydown', onDocKey)
  document.addEventListener('fullscreenchange', onFullscreenChange)
  nextTick(updatePing)
})

onBeforeUnmount(() => {
  document.removeEventListener('mousedown', onDocPointer)
  document.removeEventListener('keydown', onDocKey)
  document.removeEventListener('fullscreenchange', onFullscreenChange)
  window.removeEventListener('mousemove', onResizeMove)
  window.removeEventListener('mouseup', onResizeEnd)
  if (document.fullscreenElement === rootRef.value) void document.exitFullscreen?.()
})

watch(() => [props.data, visibleLeaves.value], () => nextTick(updatePing), { deep: true })

function clearSelection() {
  selected.value = []
}

function toggleRowSelection(row: XfTableRow, selectedState?: boolean) {
  const index = collectRows(props.data).indexOf(row)
  const key = getRowKey(row, index < 0 ? 0 : index)
  const on = selectedState ?? !isSelectedKey(key)
  toggleRow(row, index < 0 ? 0 : index, on)
}

function toggleAllSelection() {
  toggleAll(!allSelected.value)
}

function getSelectionRows() {
  return collectRows(props.data).filter((row, index) => isSelectedKey(getRowKey(row, index)))
}

function toggleRowExpansion(row: XfTableRow, expandedState?: boolean) {
  const index = collectRows(props.data).indexOf(row)
  const key = getRowKey(row, index < 0 ? 0 : index)
  const on = expandedState ?? !isExpanded(key)
  if (on !== isExpanded(key)) toggleExpand(row, index < 0 ? 0 : index)
}

function clearSort() {
  innerSort.value = null
  emit('sort-change', { key: '', order: null })
  emitChange()
}

function clearFilter(keys?: string[]) {
  if (!keys?.length) innerFilters.value = {}
  else {
    const next = { ...innerFilters.value }
    for (const key of keys) delete next[key]
    innerFilters.value = next
  }
  emit('filter-change', innerFilters.value)
  emitChange()
}

function sort(key: string, order: XfTableSortOrder | null) {
  innerSort.value = { key, order }
  emit('sort-change', innerSort.value)
  emitChange()
}

function scrollTo(options: number | ScrollToOptions) {
  const el = scrollerRef.value
  if (!el) return
  if (typeof options === 'number') el.scrollTo({ top: options })
  else el.scrollTo(options)
}

function doLayout() {
  nextTick(updatePing)
}

defineExpose({
  clearSelection,
  toggleRowSelection,
  toggleAllSelection,
  getSelectionRows,
  toggleRowExpansion,
  setCurrentRow: setCurrent,
  clearSort,
  clearFilter,
  sort,
  scrollTo,
  doLayout,
})
</script>

<template>
  <div ref="rootRef" :class="classes">
    <div v-if="toolbarVisible" :class="ns.e('toolbar')">
      <div :class="ns.e('toolbar-start')">
        <span v-if="title" :class="ns.e('title')">{{ title }}</span>
        <slot name="toolbar" />
      </div>
      <div :class="ns.e('toolbar-end')">
        <button v-if="showRefresh" type="button" :class="ns.e('tool')" aria-label="刷新" @click="onRefresh">
          <xf-icon name="refresh-cw" :size="16" :spin="loading" />
        </button>
        <button
          v-if="showFullscreen"
          type="button"
          :class="[ns.e('tool'), ns.is('active', fullscreen)]"
          :aria-label="fullscreen ? '退出全屏' : '全屏'"
          @click="toggleFullscreen"
        >
          <xf-icon :name="fullscreen ? 'minimize' : 'maximize'" :size="16" />
        </button>
        <div v-if="showColumnSetting" ref="settingRef" :class="ns.e('setting')">
          <button
            type="button"
            :class="[ns.e('tool'), ns.is('active', panelOpen)]"
            aria-label="列设置"
            :aria-expanded="panelOpen"
            @click="panelOpen = !panelOpen"
          >
            <xf-icon name="settings" :size="16" />
          </button>
          <div v-if="panelOpen" :class="ns.e('panel')" role="menu">
            <label
              v-for="col in settingColumns"
              :key="col.key"
              :class="[ns.e('panel-item'), ns.is('disabled', isColumnLocked(col.key))]"
            >
              <input
                type="checkbox"
                :checked="isColumnChecked(col.key)"
                :disabled="isColumnLocked(col.key)"
                @change="toggleColumn(col.key, ($event.target as HTMLInputElement).checked)"
              />
              <span>{{ col.title || col.key }}</span>
            </label>
          </div>
        </div>
      </div>
    </div>

    <div ref="scrollerRef" :class="ns.e('scroller')" :style="scrollerStyle" @scroll="onScrollerScroll">
      <table :class="ns.e('table')" :style="tableStyle">
        <colgroup>
          <col v-if="selectionEnabled" style="width: 48px" />
          <col v-if="expandEnabled" style="width: 40px" />
          <col v-for="col in visibleLeaves" :key="col.key" :style="columnStyle(col)" />
        </colgroup>
        <thead v-if="showHeader" :class="ns.e('head')">
          <tr v-for="(row, rowIndex) in headerMatrix" :key="rowIndex">
            <th
              v-if="selectionEnabled && rowIndex === 0"
              :class="specialClass(selectionFixed())"
              :style="stickyStyle({ key: '__selection', fixed: selectionFixed() })"
              :rowspan="headerMatrix.length"
              scope="col"
            >
              <label v-if="selectionType === 'checkbox' && !hideSelectAll" :class="ns.e('check')">
                <input
                  type="checkbox"
                  :checked="allSelected"
                  :indeterminate="partialSelected"
                  :disabled="!flatRows.length"
                  aria-label="全选"
                  @change="toggleAll(($event.target as HTMLInputElement).checked)"
                />
              </label>
            </th>
            <th
              v-if="expandEnabled && rowIndex === 0"
              :class="specialClass(expandFixed())"
              :style="stickyStyle({ key: '__expand', fixed: expandFixed() })"
              :rowspan="headerMatrix.length"
              scope="col"
            />
            <th
              v-for="cell in row"
              :key="cell.column.key"
              :class="cellClass(cell.column, headerAlign(cell.column))"
              :style="columnStyle(cell.column)"
              :colspan="cell.colSpan"
              :rowspan="cell.rowSpan"
              scope="col"
              @click="emit('header-click', cell.column, $event)"
            >
              <div :class="ns.e('th')">
                <button
                  v-if="cell.isLeaf && (cell.column.sortable || cell.column.sorter)"
                  type="button"
                  :class="ns.e('th-sort')"
                  @click.stop="cycleSort(cell.column)"
                >
                  <slot :name="`header-${cell.column.key}`" :column="cell.column">
                    {{ cell.column.title ?? cell.column.key }}
                  </slot>
                  <span :class="ns.e('sort')" aria-hidden="true">
                    <i :class="ns.is('on', sortActive(cell.column, 'ascend'))" />
                    <i :class="ns.is('on', sortActive(cell.column, 'descend'))" />
                  </span>
                </button>
                <span v-else :class="ns.e('th-text')">
                  <slot :name="`header-${cell.column.key}`" :column="cell.column">
                    {{ cell.column.title ?? cell.column.key }}
                  </slot>
                </span>
                <div
                  v-if="cell.isLeaf && cell.column.filters?.length"
                  :class="ns.e('filter')"
                  :data-filter-key="cell.column.key"
                >
                  <button
                    type="button"
                    :class="[ns.e('filter-btn'), ns.is('active', Boolean(activeFilters[cell.column.key]?.length) || filterKey === cell.column.key)]"
                    aria-label="筛选"
                    @click.stop="openFilter(cell.column, $event)"
                  >
                    <xf-icon name="filter" :size="13" />
                  </button>
                </div>
                <i
                  v-if="cell.isLeaf && cell.column.resizable"
                  :class="ns.e('resize')"
                  @mousedown.stop="onResizeStart(cell.column, $event)"
                />
              </div>
            </th>
          </tr>
        </thead>
        <tbody :class="ns.e('body')">
          <tr v-if="virtualOn && virtualRange.padTop">
            <td :colspan="Math.max(colSpan, 1)" :style="{ height: `${virtualRange.padTop}px`, padding: 0, border: 0 }" />
          </tr>
          <tr v-if="!flatRows.length">
            <td :class="ns.e('empty')" :colspan="Math.max(colSpan, 1)">
              <slot name="empty">{{ emptyText }}</slot>
            </td>
          </tr>
          <template v-for="item in viewRows" :key="item.key">
            <tr
              :class="[
                ns.is('selected', isSelectedKey(item.key)),
                ns.is('current', isCurrent(item)),
                typeof rowClassName === 'function' ? rowClassName(item.row, item.sourceIndex) : rowClassName,
              ]"
              @click="onRowClick(item, $event)"
              @dblclick="emit('row-dblclick', item.row, $event)"
              @contextmenu="emit('row-contextmenu', item.row, $event)"
            >
              <td
                v-if="selectionEnabled"
                :class="specialClass(selectionFixed())"
                :style="stickyStyle({ key: '__selection', fixed: selectionFixed() })"
              >
                <label :class="ns.e('check')">
                  <input
                    :type="selectionType"
                    :checked="isSelectedKey(item.key)"
                    :disabled="!canSelect(item.row, item.sourceIndex)"
                    :aria-label="`选择第 ${item.sourceIndex + 1} 行`"
                    @click.stop
                    @change="toggleRow(item.row, item.sourceIndex, ($event.target as HTMLInputElement).checked)"
                  />
                </label>
              </td>
              <td
                v-if="expandEnabled"
                :class="specialClass(expandFixed())"
                :style="stickyStyle({ key: '__expand', fixed: expandFixed() })"
              >
                <button
                  v-if="rowCanExpand(item.row)"
                  type="button"
                  :class="[ns.e('expand'), ns.is('open', isExpanded(item.key))]"
                  :aria-label="isExpanded(item.key) ? '收起' : '展开'"
                  @click.stop="toggleExpand(item.row, item.sourceIndex)"
                >
                  <xf-icon name="chevron-right" :size="14" />
                </button>
              </td>
              <template v-for="(col, colIndex) in visibleLeaves" :key="col.key">
                <td
                  v-if="spanOf(item.row, col, item.sourceIndex, dataColumnIndex(colIndex)).rowspan && spanOf(item.row, col, item.sourceIndex, dataColumnIndex(colIndex)).colspan"
                  :class="cellClass(col, bodyAlign(col))"
                  :style="columnStyle(col)"
                  :rowspan="spanOf(item.row, col, item.sourceIndex, dataColumnIndex(colIndex)).rowspan"
                  :colspan="spanOf(item.row, col, item.sourceIndex, dataColumnIndex(colIndex)).colspan"
                  @click="emit('cell-click', item.row, col, $event)"
                >
                  <button
                    v-if="firstTreeKey === col.key && item.hasChildren"
                    type="button"
                    :class="[ns.e('tree'), ns.is('open', item.treeExpanded)]"
                    :style="{ marginLeft: `${item.depth * indentSize}px` }"
                    :aria-label="item.treeExpanded ? '收起' : '展开'"
                    @click.stop="toggleTree(item)"
                  >
                    <xf-icon name="chevron-right" :size="14" />
                  </button>
                  <span
                    v-else-if="firstTreeKey === col.key && item.depth"
                    :class="ns.e('tree-gap')"
                    :style="{ marginLeft: `${item.depth * indentSize}px` }"
                  />
                  <xf-tooltip v-if="useTooltip(col)" :content="String(displayValue(item.row, col, item.sourceIndex))">
                    <span :class="ns.e('ellipsis')">
                      <slot :name="col.key" :row="item.row" :index="item.sourceIndex" :column="col">
                        {{ displayValue(item.row, col, item.sourceIndex) }}
                      </slot>
                    </span>
                  </xf-tooltip>
                  <slot v-else :name="col.key" :row="item.row" :index="item.sourceIndex" :column="col">
                    <div
                      v-if="isActionColumn(col) && visibleRowActions(col, item.row, item.sourceIndex).length"
                      :class="ns.e('actions')"
                    >
                      <xf-tooltip
                        v-for="act in visibleRowActions(col, item.row, item.sourceIndex)"
                        :key="actionItemKey(act)"
                        :content="act.label"
                      >
                        <button
                          type="button"
                          :class="[ns.e('action-btn'), ns.is('danger', act.type === 'danger')]"
                          :aria-label="act.label"
                          :disabled="isActionDisabled(act, item.row, item.sourceIndex)"
                          @click.stop="onActionClick(act, item.row, item.sourceIndex)"
                        >
                          <xf-icon :name="resolveActionIcon(act.icon)" :size="16" />
                        </button>
                      </xf-tooltip>
                    </div>
                    <template v-else>{{ displayValue(item.row, col, item.sourceIndex) }}</template>
                  </slot>
                </td>
              </template>
            </tr>
            <tr v-if="expandEnabled && isExpanded(item.key)" :class="ns.e('expand-row')">
              <td :class="ns.e('expand-cell')" :colspan="Math.max(colSpan, 1)">
                <slot name="expand" :row="item.row" :index="item.sourceIndex" />
              </td>
            </tr>
          </template>
          <tr v-if="virtualOn && virtualRange.padBottom">
            <td :colspan="Math.max(colSpan, 1)" :style="{ height: `${virtualRange.padBottom}px`, padding: 0, border: 0 }" />
          </tr>
        </tbody>
        <tfoot v-if="showSummary && flatRows.length" :class="ns.e('foot')">
          <tr>
            <td
              v-if="selectionEnabled"
              :class="specialClass(selectionFixed())"
              :style="stickyStyle({ key: '__selection', fixed: selectionFixed() })"
            />
            <td
              v-if="expandEnabled"
              :class="specialClass(expandFixed())"
              :style="stickyStyle({ key: '__expand', fixed: expandFixed() })"
            />
            <td
              v-for="(cell, index) in summaryCells()"
              :key="visibleLeaves[index]?.key ?? index"
              :class="cellClass(visibleLeaves[index] ?? { key: String(index) }, bodyAlign(visibleLeaves[index] ?? { key: String(index) }))"
              :style="visibleLeaves[index] ? columnStyle(visibleLeaves[index]) : undefined"
            >
              <slot name="summary" :index="index" :column="visibleLeaves[index]" :value="cell">{{ cell }}</slot>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div
      v-if="filterColumn"
      ref="filterPanelRef"
      :class="[ns.e('panel'), ns.e('filter-panel')]"

      :style="{ top: `${filterPos.top}px`, left: `${filterPos.left}px` }"
      @click.stop
    >
      <label
        v-for="option in filterColumn.filters"
        :key="String(option.value)"
        :class="ns.e('panel-item')"
      >
        <input
          :type="filterColumn.filterMultiple === false ? 'radio' : 'checkbox'"
          :checked="draftFilters.includes(option.value)"
          @change="toggleDraft(option.value, filterColumn.filterMultiple !== false)"
        />
        <span>{{ option.text }}</span>
      </label>
      <div :class="ns.e('filter-actions')">
        <button type="button" @click="resetFilter(filterColumn)">重置</button>
        <button type="button" class="is-primary" @click="applyFilter(filterColumn)">确定</button>
      </div>
    </div>

    <div v-if="$slots.footer" :class="ns.e('footer')">
      <slot name="footer" />
    </div>

    <xf-pagination
      v-if="pager"
      :class="ns.e('pager')"
      :current="currentPage"
      :page-size="pageSize"
      :total="total"
      :page-size-options="pager.pageSizeOptions"
      :show-size-changer="pager.showSizeChanger !== false"
      :show-quick-jumper="pager.showQuickJumper"
      :show-total="pager.showTotal !== false"
      :hide-on-single-page="pager.hideOnSinglePage"
      :simple="pager.simple"
      :disabled="pager.disabled"
      :size="size"
      @change="onPagerChange"
    />

    <div v-if="loading" :class="ns.e('loading')" aria-busy="true">
      <xf-icon name="loading" spin :size="22" />
    </div>
  </div>
</template>
