<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfTable from '../table/Table.vue'
import XfQueryFilter from '../query-filter/QueryFilter.vue'
import type { XfTableRow, XfTableSortState } from '../table/table'
import type { XfProTableParams, XfProTableProps } from './pro-table'
import { createInitialProQuery, normalizeResult } from './pro-table'

defineOptions({ name: 'XfProTable' })

const props = withDefaults(defineProps<XfProTableProps>(), {
  fields: () => [],
  columns: () => [],
  request: undefined,
  data: () => [],
  total: undefined,
  title: undefined,
  rowKey: 'id',
  defaultPageSize: 10,
  searchable: true,
  queryProps: () => ({}),
  tableProps: () => ({}),
  transform: undefined,
})

const emit = defineEmits<{
  'query-change': [query: Record<string, unknown>]
  'load': [params: XfProTableParams]
  'loaded': [result: { data: XfTableRow[]; total: number }]
  error: [error: unknown]
  'selection-change': [keys: Array<string | number>, rows: XfTableRow[]]
}>()

const ns = useNamespace('pro-table')
const query = ref<Record<string, unknown>>(createInitialProQuery(props.fields))
const page = ref(1)
const pageSize = ref(props.defaultPageSize)
const total = ref(props.total ?? props.data.length)
const rows = ref<XfTableRow[]>(props.data)
const loading = ref(false)
const sorter = ref<XfTableSortState | null>(null)
const filters = ref<Record<string, Array<string | number | boolean>>>({})
let requestSeq = 0

const remote = computed(() => typeof props.request === 'function')
const displayRows = computed(() => (remote.value ? rows.value : props.data))
const displayTotal = computed(() => (remote.value ? total.value : props.total ?? props.data.length))

function buildParams(): XfProTableParams {
  return {
    query: { ...query.value },
    page: page.value,
    pageSize: pageSize.value,
    sorter: sorter.value,
    filters: filters.value,
  }
}

async function reload() {
  if (!props.request) return
  const seq = ++requestSeq
  loading.value = true
  const params = buildParams()
  emit('load', params)
  try {
    const raw = await props.request(params)
    if (seq !== requestSeq) return
    const result = normalizeResult(raw)
    rows.value = props.transform ? props.transform(result.data) : result.data
    total.value = result.total
    emit('loaded', { data: rows.value, total: total.value })
  } catch (error) {
    if (seq !== requestSeq) return
    emit('error', error)
  } finally {
    if (seq === requestSeq) loading.value = false
  }
}

function search(value: Record<string, unknown>) {
  query.value = { ...value }
  page.value = 1
  emit('query-change', query.value)
  void reload()
}

function reset(value: Record<string, unknown>) {
  query.value = { ...value }
  page.value = 1
  emit('query-change', query.value)
  void reload()
}

function onPageChange(nextPage: number, nextSize: number) {
  page.value = nextPage
  pageSize.value = nextSize
  void reload()
}

const pager = computed(() => ({
  current: page.value,
  pageSize: pageSize.value,
  total: displayTotal.value,
  showSizeChanger: true,
}))

const passthrough = computed(() => {
  const base = { ...props.tableProps } as Record<string, unknown>
  // 这些键由 ProTable 统一托管，避免被 tableProps 意外覆盖
  delete base.data
  delete base.columns
  delete base.loading
  delete base.pagination
  delete base.title
  delete base.rowKey
  return base
})

function onRefresh() {
  void reload()
}

function onTableChange(payload: {
  sorter: XfTableSortState | null
  filters: Record<string, Array<string | number | boolean>>
}) {
  sorter.value = payload.sorter
  filters.value = payload.filters
  if (remote.value) void reload()
}

watch(
  () => props.fields,
  (fields) => {
    const defaults = createInitialProQuery(fields)
    query.value = { ...defaults, ...query.value }
  },
)

watch(
  () => props.data,
  (data) => {
    if (!remote.value) rows.value = data
  },
)

onMounted(() => {
  void reload()
})

defineExpose({ reload, search, reset, query, page, pageSize })
</script>

<template>
  <div :class="ns.b()">
    <xf-query-filter
      v-if="searchable && fields.length"
      :class="ns.e('query')"
      :fields="fields"
      :model-value="query"
      v-bind="queryProps"
      @search="search"
      @reset="reset"
      @update:model-value="(value: Record<string, unknown>) => (query = value)"
    />

    <xf-table
      :class="ns.e('table')"
      v-bind="passthrough"
      :title="title"
      :columns="columns"
      :data="displayRows"
      :row-key="rowKey"
      :loading="loading"
      :pagination="pager"
      @refresh="onRefresh"
      @page-change="onPageChange"
      @change="onTableChange"
      @selection-change="(keys: Array<string | number>, selected: XfTableRow[]) => emit('selection-change', keys, selected)"
    >
      <template v-for="(_, name) in $slots" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps ?? {}" />
      </template>
    </xf-table>
  </div>
</template>
