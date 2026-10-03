<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import { useLocale } from '../locale'
import XfIcon from '../icon/Icon.vue'
import type { XfPaginationProps } from './pagination'
import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_PAGE_SIZES,
  mergePageSizes,
  pageCountOf,
  pageListOf,
} from './pagination-utils'

defineOptions({ name: 'XfPagination' })

const props = withDefaults(defineProps<XfPaginationProps>(), {
  total: 0,
  pageSizeOptions: () => [...DEFAULT_PAGE_SIZES],
  showSizeChanger: true,
  showQuickJumper: false,
  showTotal: true,
  hideOnSinglePage: false,
  simple: false,
  disabled: false,
})

const emit = defineEmits<{
  'update:current': [page: number]
  'update:pageSize': [size: number]
  change: [current: number, pageSize: number]
}>()

const ns = useNamespace('pagination')
const config = useConfig()
const { t } = useLocale()
const innerCurrent = ref(props.current ?? 1)
const innerPageSize = ref(props.pageSize ?? DEFAULT_PAGE_SIZE)
const jumpValue = ref('')

watch(
  () => props.current,
  (value) => {
    if (typeof value === 'number' && value > 0) innerCurrent.value = value
  },
)

watch(
  () => props.pageSize,
  (value) => {
    if (typeof value === 'number' && value > 0) innerPageSize.value = value
  },
)

const size = computed(() => props.size ?? config.value.size)
const current = computed(() => props.current ?? innerCurrent.value)
const pageSize = computed(() => props.pageSize ?? innerPageSize.value)
const sizes = computed(() => mergePageSizes(props.pageSizeOptions, pageSize.value))
const total = computed(() => Math.max(0, props.total ?? 0))
const pageCount = computed(() => pageCountOf(total.value, pageSize.value))
const pages = computed(() => pageListOf(pageCount.value, current.value))
const visible = computed(() => !(props.hideOnSinglePage && pageCount.value <= 1))

function commit(page: number, sizeValue = pageSize.value) {
  const nextSize = Math.max(1, sizeValue)
  const count = pageCountOf(total.value, nextSize)
  const nextPage = Math.min(count, Math.max(1, Math.trunc(page)))
  innerPageSize.value = nextSize
  innerCurrent.value = nextPage
  emit('update:pageSize', nextSize)
  emit('update:current', nextPage)
  emit('change', nextPage, nextSize)
}

function goPage(page: number) {
  if (props.disabled || page === current.value) return
  commit(page)
}

function changePageSize(sizeValue: number) {
  if (props.disabled || sizeValue === pageSize.value) return
  commit(1, sizeValue)
}

function jump() {
  const raw = jumpValue.value.trim()
  if (!raw) return
  const next = Number(raw)
  jumpValue.value = ''
  if (!Number.isFinite(next)) return
  goPage(next)
}

watch(pageCount, (count) => {
  if (current.value > count) commit(count)
})
</script>

<template>
  <nav
    v-if="visible"
    :class="[ns.b(), ns.m(size), ns.is('simple', simple), ns.is('disabled', disabled)]"
    aria-label="分页"
  >
    <span v-if="showTotal" :class="ns.e('total')">{{ t('pagination.total', { total }) }}</span>
    <select
      v-if="showSizeChanger"
      :class="ns.e('size')"
      :value="pageSize"
      :disabled="disabled"
      aria-label="每页条数"
      @change="changePageSize(Number(($event.target as HTMLSelectElement).value))"
    >
      <option v-for="option in sizes" :key="option" :value="option">{{ t('pagination.pageSize', { size: option }) }}</option>
    </select>
    <button type="button" :disabled="current <= 1 || disabled" :aria-label="t('pagination.prev')" @click="goPage(current - 1)">
      <xf-icon name="chevron-left" :size="14" />
    </button>
    <template v-if="simple">
      <span :class="ns.e('simple')">{{ current }} / {{ pageCount }}</span>
    </template>
    <template v-else>
      <template v-for="(page, index) in pages" :key="page">
        <span v-if="index > 0 && page - pages[index - 1]! > 1" :class="ns.e('ellipsis')">…</span>
        <button
          type="button"
          :class="ns.is('active', page === current)"
          :aria-current="page === current ? 'page' : undefined"
          :disabled="disabled"
          @click="goPage(page)"
        >
          {{ page }}
        </button>
      </template>
    </template>
    <button type="button" :disabled="current >= pageCount || disabled" :aria-label="t('pagination.next')" @click="goPage(current + 1)">
      <xf-icon name="chevron-right" :size="14" />
    </button>
    <span v-if="showQuickJumper" :class="ns.e('jumper')">
      <span>{{ t('pagination.goto') }}</span>
      <input
        :class="ns.e('jumper-input')"
        :value="jumpValue"
        :disabled="disabled"
        inputmode="numeric"
        :aria-label="t('pagination.jumper')"
        @input="jumpValue = ($event.target as HTMLInputElement).value"
        @keydown.enter.prevent="jump"
        @blur="jump"
      />
      <span>{{ t('pagination.page') }}</span>
    </span>
  </nav>
</template>
