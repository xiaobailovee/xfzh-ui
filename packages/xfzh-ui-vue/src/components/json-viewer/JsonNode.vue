<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  childCount,
  childEntries,
  formatPrimitive,
  joinPath,
  jsonTypeOf,
  prettyValue,
  useJsonTreeState,
} from './json-viewer'

defineOptions({ name: 'XfJsonNode' })

const props = withDefaults(
  defineProps<{
    nodeKey?: string
    value: unknown
    depth?: number
    defaultExpandDepth?: number
    copyable?: boolean
    showCount?: boolean
    maxStringLength?: number
    defaultCollapsed?: boolean
    path?: string
    isRoot?: boolean
    isLast?: boolean
  }>(),
  {
    nodeKey: undefined,
    depth: 0,
    defaultExpandDepth: 2,
    copyable: true,
    showCount: true,
    maxStringLength: undefined,
    defaultCollapsed: false,
    path: '',
    isRoot: false,
    isLast: true,
  },
)

const emit = defineEmits<{
  copy: [payload: { path: string; value: unknown }]
}>()

const ns = useNamespace('json-node')
const state = useJsonTreeState()
const copied = ref(false)
let copyTimer: ReturnType<typeof setTimeout> | undefined

const kind = computed(() => jsonTypeOf(props.value))
const isContainer = computed(() => kind.value === 'object' || kind.value === 'array')
const entries = computed(() => (isContainer.value ? childEntries(props.value) : []))
const count = computed(() => childCount(props.value))
const countLabel = computed(() => {
  if (!props.showCount) return ''
  if (kind.value === 'array') return `[${count.value}]`
  return `{${count.value}}`
})
const visiblePath = computed(() => props.path || props.nodeKey || (props.isRoot ? '$' : ''))
const displayString = computed(() => {
  if (kind.value !== 'string') return formatPrimitive(props.value)
  const raw = props.value as string
  const max = props.maxStringLength
  if (max && max > 0 && raw.length > max) return `${JSON.stringify(raw.slice(0, max))}…"`.replace(/""$/, '"')
  return JSON.stringify(raw)
})
const stringTruncated = computed(
  () => kind.value === 'string' && Boolean(props.maxStringLength) && (props.value as string).length > (props.maxStringLength ?? 0),
)

function initialExpanded() {
  if (!isContainer.value) return false
  // 工具栏执行过全部展开/收起后，新挂载的节点也遵循该状态
  if (state && state.version.value > 0) return state.action.value === 'expand'
  if (props.defaultCollapsed) return false
  return props.depth < props.defaultExpandDepth
}

const expanded = ref(initialExpanded())

watch(
  () => props.defaultCollapsed,
  () => {
    expanded.value = initialExpanded()
  },
)

if (state) {
  watch(
    () => state.version.value,
    () => {
      if (!isContainer.value) return
      expanded.value = state.action.value === 'expand'
    },
  )
}

function toggle() {
  if (!isContainer.value) return
  expanded.value = !expanded.value
}

async function copyText(text: string) {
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
  if (copyTimer) clearTimeout(copyTimer)
  copyTimer = setTimeout(() => {
    copied.value = false
  }, 1400)
}

function onCopy() {
  const text = prettyValue(props.value)
  void copyText(text).then(() => emit('copy', { path: visiblePath.value, value: props.value }))
}
</script>

<template>
  <div :class="[ns.b(), ns.is('root', isRoot)]" role="treeitem" :aria-expanded="isContainer ? expanded : undefined">
    <div :class="ns.e('row')" @click="toggle">
      <span :class="[ns.e('toggle'), ns.is('placeholder', !isContainer)]" aria-hidden="true">
        <xf-icon v-if="isContainer" :name="expanded ? 'chevron-down' : 'chevron-right'" :size="12" />
      </span>

      <span v-if="nodeKey !== undefined" :class="ns.e('key')">
        <span v-if="isRoot" :class="ns.e('root-key')">{{ nodeKey }}</span>
        <template v-else>
          <span :class="ns.e('quote')">"</span>{{ nodeKey }}<span :class="ns.e('quote')">"</span>
        </template>
        <span :class="ns.e('colon')">:</span>
      </span>

      <template v-if="isContainer">
        <span :class="ns.e('bracket')">{{ kind === 'array' ? '[' : '{' }}</span>
        <span v-if="!expanded" :class="ns.e('fold')">
          <template v-if="showCount">{{ countLabel }}</template>
          <template v-if="count > 0">…</template>
          <template v-else>{{ kind === 'array' ? ']' : '}' }}</template>
        </span>
        <span v-if="!expanded && count > 0" :class="ns.e('bracket')">{{ kind === 'array' ? ']' : '}' }}</span>
        <span v-if="expanded && count === 0" :class="ns.e('bracket')">{{ kind === 'array' ? ']' : '}' }}</span>
        <span v-if="expanded && count > 0 && showCount" :class="ns.e('fold')">{{ countLabel }}</span>
      </template>
      <template v-else>
        <span :class="[ns.e('value'), `is-${kind}`]" :title="stringTruncated ? (value as string) : undefined">{{ displayString }}</span>
        <span v-if="stringTruncated" :class="ns.e('trim')" :title="value as string">…</span>
        <span v-if="!isLast" :class="ns.e('comma')">,</span>
      </template>

      <button
        v-if="copyable"
        type="button"
        :class="[ns.e('copy'), ns.is('copied', copied)]"
        :title="copied ? '已复制' : `复制 ${visiblePath}`"
        :aria-label="`复制 ${visiblePath}`"
        @click.stop="onCopy"
      >
        <xf-icon :name="copied ? 'check' : 'copy'" :size="12" />
      </button>
    </div>

    <div v-if="isContainer && expanded && count > 0" :class="ns.e('children')" role="group">
      <xf-json-node
        v-for="([key, child], index) in entries"
        :key="key"
        :node-key="key"
        :value="child"
        :depth="depth + 1"
        :default-expand-depth="defaultExpandDepth"
        :copyable="copyable"
        :show-count="showCount"
        :max-string-length="maxStringLength"
        :default-collapsed="defaultCollapsed"
        :path="joinPath(path || (isRoot ? '$' : ''), key, kind === 'array')"
        :is-last="index === entries.length - 1"
        @copy="(payload) => emit('copy', payload)"
      />
    </div>

    <div v-if="isContainer && expanded && count > 0" :class="ns.e('closing')" aria-hidden="true">
      <span :class="ns.e('bracket')">{{ kind === 'array' ? ']' : '}' }}</span>
      <span v-if="!isLast" :class="ns.e('comma')">,</span>
    </div>
  </div>
</template>
