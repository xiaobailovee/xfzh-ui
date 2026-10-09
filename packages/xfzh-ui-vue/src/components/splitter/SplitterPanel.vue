<script setup lang="ts">
import { computed, inject, onBeforeUnmount, onMounted, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  parseSplitterSize,
  splitterContextKey,
  type XfSplitterPanelRecord,
  type XfSplitterPanelProps,
} from './splitter'

defineOptions({ name: 'XfSplitterPanel' })

const props = withDefaults(defineProps<XfSplitterPanelProps>(), {
  min: 0,
  max: Number.POSITIVE_INFINITY,
  resizable: true,
  collapsible: false,
})

const emit = defineEmits<{
  'update:size': [size: number]
  collapse: [collapsed: boolean]
}>()

const ns = useNamespace('splitter-panel')
const context = inject(splitterContextKey)!
if (!context) throw new Error('XfSplitterPanel 必须放在 XfSplitter 内使用')

const collapsed = ref(false)
const resolved = ref<number>()
let unregister: (() => void) | undefined

function limitOf(value: XfSplitterPanelProps['min'], total: number, fallback: number) {
  const parsed = parseSplitterSize(value, total)
  return parsed == null ? fallback : parsed
}

const record: XfSplitterPanelRecord = {
  id: 0,
  isCollapsed: () => collapsed.value,
  getState: (total) => ({
    min: limitOf(props.min, total, 0),
    max: limitOf(props.max, total, Number.POSITIVE_INFINITY),
    resizable: props.resizable !== false,
    collapsible: Boolean(props.collapsible),
    preferred: parseSplitterSize(props.size, total),
    defaultSize: parseSplitterSize(props.defaultSize, total),
  }),
  setSize: (px) => {
    resolved.value = px
    if (px != null) emit('update:size', px)
  },
  setCollapsed: (value) => {
    collapsed.value = value
    emit('collapse', value)
  },
}

onMounted(() => {
  unregister = context.register(record)
})

onBeforeUnmount(() => {
  unregister?.()
})

const classes = computed(() => {
  void context.stamp.value
  return [ns.b(), ns.is('collapsed', collapsed.value), ns.is('last', !context.showBarAfter(record.id))]
})

const style = computed(() => {
  void context.stamp.value
  return context.paneStyle(record.id)
})

function onBarDown(event: PointerEvent) {
  context.beginResize(record.id, event)
}

const collapseIcon = computed(() => {
  const vertical = context.layout.value === 'vertical'
  if (collapsed.value) return vertical ? 'chevron-down' : 'chevron-right'
  return vertical ? 'chevron-up' : 'chevron-left'
})
</script>

<template>
  <div :class="classes" :style="style">
    <div :class="ns.e('body')">
      <slot />
    </div>
    <div
      v-if="context.showBarAfter(record.id)"
      :class="[
        ns.e('bar'),
        ns.is('disabled', !context.canResizeAfter(record.id)),
        ns.is('dragging', context.dragging.value),
      ]"
      role="separator"
      :aria-orientation="context.layout.value"
      :aria-disabled="!context.canResizeAfter(record.id) || undefined"
      @pointerdown="onBarDown"
    >
      <button
        v-if="context.canCollapse(record.id)"
        type="button"
        :class="ns.e('collapse')"
        :aria-label="collapsed ? '展开面板' : '收起面板'"
        @pointerdown.stop
        @click="context.toggleCollapse(record.id)"
      >
        <xf-icon :name="collapseIcon" :size="12" />
      </button>
      <span :class="ns.e('grip')" aria-hidden="true" />
    </div>
  </div>
</template>
