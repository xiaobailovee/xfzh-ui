<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, provide, reactive, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import {
  clamp,
  redistribute,
  SPLITTER_BAR_SIZE,
  splitterContextKey,
  type XfSplitterLayout,
  type XfSplitterPanelRecord,
  type XfSplitterProps,
} from './splitter'

defineOptions({ name: 'XfSplitter' })

const props = withDefaults(defineProps<XfSplitterProps>(), {
  layout: 'horizontal',
  lazy: false,
})

const emit = defineEmits<{
  resizeStart: [sizes: number[]]
  resize: [sizes: number[]]
  resizeEnd: [sizes: number[]]
  collapse: [index: number, collapsed: boolean]
}>()

const ns = useNamespace('splitter')
const rootRef = ref<HTMLElement | null>(null)
const panels = reactive<XfSplitterPanelRecord[]>([])
const sizes = ref<number[]>([])
const preview = ref<number[] | null>(null)
const dragging = ref(false)
const activeBar = ref(-1)
const stamp = ref(0)
let seq = 0
let startPointer = 0
let startSizes: number[] = []
let startTotal = 0
let draft: number[] = []

const layout = computed<XfSplitterLayout>(() => props.layout)
const displaySizes = computed(() => preview.value ?? sizes.value)

function totalSize() {
  const el = rootRef.value
  if (!el) return 0
  return layout.value === 'horizontal' ? el.clientWidth : el.clientHeight
}

function states(total: number) {
  return panels.map((panel) => panel.getState(total))
}

function indexOf(id: number) {
  return panels.findIndex((panel) => panel.id === id)
}

function measure(preserve = true) {
  const total = totalSize()
  if (!panels.length) {
    sizes.value = []
    preview.value = null
    return
  }
  if (!total) return
  const nextStates = states(total)
  const preferred = nextStates.map((state, index) => {
    if (panels[index].isCollapsed()) return SPLITTER_BAR_SIZE
    if (state.preferred != null) return state.preferred
    if (preserve && sizes.value[index] != null) return sizes.value[index]
    return state.defaultSize
  })
  const known = preferred.reduce<number>((sum, value) => sum + (value ?? 0), 0)
  const unset = preferred.filter((value) => value == null).length
  const rest = Math.max(0, total - known)
  const fallback = unset > 0 ? rest / unset : 0
  const next = preferred.map((value, index) => {
    if (panels[index].isCollapsed()) return SPLITTER_BAR_SIZE
    return clamp(value ?? fallback, nextStates[index].min, Math.min(nextStates[index].max, total))
  })
  const currentSum = next.reduce((sum, value) => sum + value, 0)
  if (currentSum > 0 && Math.abs(currentSum - total) > 0.5) {
    const items = next
      .map((value, index) => ({ index, value }))
      .filter((item) => !panels[item.index].isCollapsed())
    const delta = total - currentSum
    if (delta > 0) {
      const room = items.reduce((sum, item) => sum + Math.max(0, nextStates[item.index].max - item.value), 0) || items.length || 1
      items.forEach((item) => {
        next[item.index] += (Math.max(0, nextStates[item.index].max - item.value) / room) * delta
      })
    } else {
      const shrinkable = items.filter((item) => item.value > nextStates[item.index].min)
      const room =
        shrinkable.reduce((sum, item) => sum + (item.value - nextStates[item.index].min), 0) || shrinkable.length || 1
      shrinkable.forEach((item) => {
        next[item.index] -= ((item.value - nextStates[item.index].min) / room) * -delta
      })
    }
  }
  sizes.value = next
  stamp.value += 1
}

function apply(next: number[], emitName?: 'resize' | 'resizeEnd') {
  sizes.value = next
  preview.value = null
  next.forEach((value, index) => {
    if (!panels[index].isCollapsed()) panels[index].setSize(value)
  })
  stamp.value += 1
  if (emitName === 'resize') emit('resize', next.slice())
  if (emitName === 'resizeEnd') emit('resizeEnd', next.slice())
}

function pointerValue(event: PointerEvent) {
  const el = rootRef.value
  if (!el) return 0
  const rect = el.getBoundingClientRect()
  return layout.value === 'horizontal' ? event.clientX - rect.left : event.clientY - rect.top
}

function limits(total: number) {
  const next = states(total)
  return {
    mins: next.map((state, index) => (panels[index].isCollapsed() ? 0 : state.min)),
    maxs: next.map((state, index) => (panels[index].isCollapsed() ? 0 : Math.min(state.max, total))),
  }
}

function beginResize(id: number, event: PointerEvent) {
  const index = indexOf(id)
  if (!canResizeAfter(id)) return
  event.preventDefault()
  dragging.value = true
  activeBar.value = index
  startPointer = pointerValue(event)
  startTotal = totalSize()
  startSizes = sizes.value.slice()
  draft = startSizes.slice()
  emit('resizeStart', startSizes.slice())
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value || activeBar.value < 0) return
  const { mins, maxs } = limits(startTotal)
  const next = redistribute(startSizes, activeBar.value, pointerValue(event) - startPointer, mins, maxs)
  draft = next
  if (props.lazy) {
    preview.value = next
    stamp.value += 1
    return
  }
  apply(next, 'resize')
}

function onPointerUp() {
  if (!dragging.value) return
  apply(draft.length ? draft : sizes.value, 'resizeEnd')
  dragging.value = false
  activeBar.value = -1
  preview.value = null
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
}

function toggleCollapse(id: number) {
  const index = indexOf(id)
  const panel = panels[index]
  if (!panel?.getState(totalSize() || 1).collapsible) return
  const next = !panel.isCollapsed()
  panel.setCollapsed(next)
  emit('collapse', index, next)
  nextTick(() => measure(false))
}

function register(panel: XfSplitterPanelRecord) {
  if (!panel.id) {
    seq += 1
    panel.id = seq
  }
  panels.push(panel)
  nextTick(() => measure(false))
  return () => {
    const index = panels.indexOf(panel)
    if (index >= 0) panels.splice(index, 1)
    nextTick(() => measure(false))
  }
}

function paneStyle(id: number) {
  const index = indexOf(id)
  if (index < 0) return undefined
  const size = displaySizes.value[index]
  if (size == null) return { flex: '1 1 0', minWidth: '0', minHeight: '0' }
  return {
    flex: `0 0 ${Math.max(0, size)}px`,
    minWidth: '0',
    minHeight: '0',
  }
}

function showBarAfter(id: number) {
  const index = indexOf(id)
  return index >= 0 && index < panels.length - 1
}

function canResizeAfter(id: number) {
  const index = indexOf(id)
  if (index < 0 || index >= panels.length - 1) return false
  if (panels[index].isCollapsed() || panels[index + 1].isCollapsed()) return false
  return panels[index].getState(totalSize() || 1).resizable !== false
}

function canCollapse(id: number) {
  const index = indexOf(id)
  return Boolean(panels[index]?.getState(totalSize() || 1).collapsible)
}

function previewStyle() {
  if (!preview.value || activeBar.value < 0) return undefined
  const offset = preview.value.slice(0, activeBar.value + 1).reduce((sum, value) => sum + value, 0)
  return layout.value === 'horizontal' ? { left: `${offset}px` } : { top: `${offset}px` }
}

provide(splitterContextKey, {
  layout,
  stamp,
  register,
  paneStyle,
  showBarAfter,
  canResizeAfter,
  canCollapse,
  beginResize,
  toggleCollapse,
  dragging,
})

let observer: ResizeObserver | null = null

onMounted(() => {
  measure(false)
  if (typeof ResizeObserver !== 'undefined' && rootRef.value) {
    observer = new ResizeObserver(() => measure(true))
    observer.observe(rootRef.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
})

watch(layout, () => nextTick(() => measure(false)))

const classes = computed(() => [
  ns.b(),
  ns.m(layout.value),
  ns.is('dragging', dragging.value),
  ns.is('lazy', props.lazy && dragging.value),
])
</script>

<template>
  <div ref="rootRef" :class="classes">
    <slot />
    <div v-if="lazy && dragging && preview" :class="ns.e('preview')" :style="previewStyle()" />
  </div>
</template>
