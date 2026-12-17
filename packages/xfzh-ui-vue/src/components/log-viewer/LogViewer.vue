<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  LOG_LEVELS,
  LOG_LEVEL_LABELS,
  filterLogs,
  levelClass,
  normalizeLogs,
  toCssHeight,
  type XfLogLevel,
  type XfLogViewerProps,
} from './log-viewer'

defineOptions({ name: 'XfLogViewer' })

const props = withDefaults(defineProps<XfLogViewerProps>(), {
  logs: () => [],
  title: undefined,
  height: 320,
  showToolbar: true,
  showLineNumbers: true,
  wrap: false,
  keyword: undefined,
  level: undefined,
  autoScroll: true,
  rowHeight: 22,
  maxLines: 2000,
  copyable: true,
})

const emit = defineEmits<{
  'update:keyword': [value: string]
  'update:level': [value: XfLogLevel | 'all']
  copy: [text: string]
}>()

const ns = useNamespace('log-viewer')
const scrollerRef = ref<HTMLElement | null>(null)
const copied = ref(false)

const innerKeyword = ref(props.keyword ?? '')
const innerLevel = ref<XfLogLevel | 'all'>(props.level ?? 'all')
const follow = ref(props.autoScroll)
const scrollTop = ref(0)
const viewHeight = ref(typeof props.height === 'number' ? props.height : 320)

let copyTimer: ReturnType<typeof setTimeout> | undefined
let observer: ResizeObserver | null = null

watch(
  () => props.keyword,
  (value) => {
    if (value !== undefined) innerKeyword.value = value
  },
)

watch(
  () => props.level,
  (value) => {
    if (value !== undefined) innerLevel.value = value
  },
)

watch(
  () => props.autoScroll,
  (value) => {
    follow.value = value
  },
)

const allLines = computed(() => normalizeLogs(props.logs))

const levelCounts = computed(() => {
  const counts: Record<string, number> = { all: allLines.value.length }
  for (const level of LOG_LEVELS) counts[level] = 0
  for (const line of allLines.value) counts[line.level]++
  return counts
})

const levelTabs = computed(() => {
  const tabs: Array<{ key: XfLogLevel | 'all'; label: string; count: number }> = [
    { key: 'all', label: '全部', count: levelCounts.value.all },
  ]
  for (const level of LOG_LEVELS) {
    if (levelCounts.value[level] > 0) {
      tabs.push({ key: level, label: LOG_LEVEL_LABELS[level], count: levelCounts.value[level] })
    }
  }
  return tabs
})

const filtered = computed(() =>
  filterLogs(allLines.value, { level: innerLevel.value, keyword: innerKeyword.value }),
)

const virtual = computed(() => !props.wrap && filtered.value.length > 80)
const renderedLines = computed(() => {
  const lines = filtered.value
  if (!virtual.value) return lines.map((line, index) => ({ line, index }))
  const start = Math.max(0, Math.floor(scrollTop.value / props.rowHeight) - 8)
  const count = Math.ceil(viewHeight.value / props.rowHeight) + 16
  const end = Math.min(lines.length, start + count, Math.max(props.maxLines, count))
  const out: Array<{ line: (typeof lines)[number]; index: number }> = []
  for (let i = start; i < end; i++) out.push({ line: lines[i], index: i })
  return out
})

const offsetY = computed(() => {
  if (!virtual.value) return 0
  const start = Math.max(0, Math.floor(scrollTop.value / props.rowHeight) - 8)
  return start * props.rowHeight
})

const spacerHeight = computed(() => {
  if (!virtual.value) return undefined
  const limit = Math.min(filtered.value.length, props.maxLines)
  return limit * props.rowHeight
})

const scrollerStyle = computed(() => ({
  height: toCssHeight(props.height),
  '--xf-log-row-height': `${props.rowHeight}px`,
}))

const bodyHeight = computed(() => {
  const total = virtual.value ? spacerHeight.value ?? 0 : filtered.value.length * props.rowHeight
  return Math.max(total, 1)
})

function setKeyword(event: Event) {
  const value = (event.target as HTMLInputElement).value
  innerKeyword.value = value
  emit('update:keyword', value)
}

function pickLevel(level: XfLogLevel | 'all') {
  innerLevel.value = level
  emit('update:level', level)
  scrollToTopSoon()
}

function toggleFollow() {
  follow.value = !follow.value
  if (follow.value) scrollToBottom()
}

function scrollToTopSoon() {
  nextTick(() => {
    const el = scrollerRef.value
    if (!el) return
    el.scrollTop = 0
    scrollTop.value = 0
  })
}

function scrollToBottom() {
  nextTick(() => {
    const el = scrollerRef.value
    if (!el) return
    if (!props.wrap && filtered.value.length > props.maxLines) {
      el.scrollTop = props.maxLines * props.rowHeight
    } else {
      el.scrollTop = el.scrollHeight
    }
    scrollTop.value = el.scrollTop
  })
}

function onScroll() {
  const el = scrollerRef.value
  if (!el) return
  scrollTop.value = el.scrollTop
}

watch(
  () => filtered.value.length,
  () => {
    if (follow.value) scrollToBottom()
  },
)

watch(
  () => props.logs,
  () => {
    if (follow.value) scrollToBottom()
  },
  { deep: false },
)

async function copyAll() {
  const text = filtered.value.map((line) => line.raw).join('\n')
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text)
    else {
      const area = document.createElement('textarea')
      area.value = text
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand?.('copy')
      document.body.removeChild(area)
    }
  } catch {
    return
  }
  copied.value = true
  emit('copy', text)
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 1500)
}

function measure() {
  const el = scrollerRef.value
  if (el && el.clientHeight > 0) viewHeight.value = el.clientHeight
}

onMounted(() => {
  measure()
  if (typeof ResizeObserver !== 'undefined' && scrollerRef.value) {
    observer = new ResizeObserver(measure)
    observer.observe(scrollerRef.value)
  }
  if (follow.value) scrollToBottom()
})

onBeforeUnmount(() => {
  observer?.disconnect()
  if (copyTimer) clearTimeout(copyTimer)
})

defineExpose({
  scrollToBottom,
  scrollToTopSoon,
  scrollerRef,
})
</script>

<template>
  <div :class="[ns.b(), ns.is('wrap', wrap)]">
    <div v-if="showToolbar" :class="ns.e('toolbar')">
      <div :class="ns.e('bar-left')">
        <slot name="title">
          <span v-if="title" :class="ns.e('title')">{{ title }}</span>
        </slot>
        <div :class="ns.e('levels')" role="tablist" aria-label="日志级别">
          <button
            v-for="tab in levelTabs"
            :key="tab.key"
            type="button"
            role="tab"
            :class="[ns.e('level'), levelClass(tab.key === 'all' ? 'other' : tab.key), ns.is('active', innerLevel === tab.key)]"
            :aria-selected="innerLevel === tab.key"
            @click="pickLevel(tab.key)"
          >
            {{ tab.label }} <span :class="ns.e('level-count')">{{ tab.count }}</span>
          </button>
        </div>
      </div>
      <div :class="ns.e('bar-right')">
        <label :class="ns.e('search')">
          <xf-icon name="search" :size="14" />
          <input
            type="search"
            :value="innerKeyword"
            :class="ns.e('search-input')"
            placeholder="搜索日志关键字"
            aria-label="搜索日志关键字"
            @input="setKeyword"
          />
        </label>
        <button
          type="button"
          :class="[ns.e('tool'), ns.is('active', follow)]"
          :aria-pressed="follow"
          :title="follow ? '正在跟随最新日志' : '已暂停跟随'"
          @click="toggleFollow"
        >
          <xf-icon :name="follow ? 'arrow-down' : 'pause'" :size="14" />
          <span>{{ follow ? '跟随' : '已暂停' }}</span>
        </button>
        <button
          v-if="copyable"
          type="button"
          :class="[ns.e('tool'), ns.is('active', copied)]"
          :title="copied ? '已复制' : '复制当前日志'"
          aria-label="复制当前日志"
          @click="copyAll"
        >
          <xf-icon :name="copied ? 'check' : 'copy'" :size="14" />
        </button>
      </div>
    </div>

    <div
      ref="scrollerRef"
      :class="ns.e('scroller')"
      :style="scrollerStyle"
      role="log"
      aria-live="off"
      @scroll="onScroll"
    >
      <div v-if="filtered.length === 0" :class="ns.e('empty')">
        <slot name="empty">暂无日志</slot>
      </div>
      <div v-else :class="ns.e('spacer')" :style="{ height: `${bodyHeight}px` }">
        <div :class="ns.e('rows')" :style="virtual ? { transform: `translateY(${offsetY}px)` } : undefined">
          <div
            v-for="{ line, index } in renderedLines"
            :key="index"
            :class="[ns.e('row'), line.level]"
          >
            <span v-if="showLineNumbers" :class="ns.e('ln')" aria-hidden="true">{{ index + 1 }}</span>
            <span :class="ns.e('text')">{{ line.raw }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
