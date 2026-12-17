<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import {
  getDropIndex,
  itemKeyOf,
  moveItem,
  type XfSortableItem,
  type XfSortableKey,
  type XfSortableListProps,
} from './sortable-list'

defineOptions({ name: 'XfSortableList' })

const props = withDefaults(defineProps<XfSortableListProps>(), {
  modelValue: () => [],
  horizontal: false,
  handleOnly: false,
  disabled: false,
  keyboardStep: 1,
  emptyText: '暂无项目',
})

const emit = defineEmits<{
  'update:modelValue': [value: XfSortableItem[]]
  change: [value: XfSortableItem[], detail: { from: number; to: number }]
  move: [detail: { from: number; to: number; item: XfSortableItem }]
}>()

const ns = useNamespace('sortable-list')
const rootRef = ref<HTMLElement | null>(null)
const draggingIndex = ref<number | null>(null)
const activeIndex = ref<number | null>(null)
const previewList = ref<XfSortableItem[] | null>(null)

const draggingClass = 'xf-sortable-list-dragging'
const fallbackKeys = new WeakMap<XfSortableItem, number>()
let fallbackKeySeed = 0

const list = computed(() => props.modelValue ?? [])
const displayList = computed(() => previewList.value ?? list.value)

interface PendingDrag {
  index: number
  pointerId: number
  startX: number
  startY: number
  offsetX: number
  offsetY: number
  itemEl: HTMLElement
}

interface DragSession {
  pointerId: number
  startIndex: number
  index: number
  offsetX: number
  offsetY: number
  width: number
  height: number
  ghost: HTMLElement
  origin: XfSortableItem[]
}

let pending: PendingDrag | null = null
let session: DragSession | null = null

function commit(next: XfSortableItem[], from: number, to: number) {
  emit('update:modelValue', next)
  emit('change', next, { from, to })
  emit('move', { from, to, item: next[to] })
}

function canDrag(index: number): boolean {
  if (props.disabled) return false
  return !list.value[index]?.disabled
}

function itemLabel(item: XfSortableItem, index: number): string {
  return item.label ?? String(itemKeyOf(item, index))
}

function keyOf(item: XfSortableItem, index: number): XfSortableKey {
  return itemKeyOf(item, index)
}

/** 没有提供 key 时也使用稳定标识，保证拖拽过程中元素可以平滑过渡 */
function renderKey(item: XfSortableItem, index: number): string | number {
  if (item.key != null) return item.key
  let key = fallbackKeys.get(item)
  if (key === undefined) {
    key = fallbackKeySeed++
    fallbackKeys.set(item, key)
  }
  return `__xf_sortable_${key}`
}

function itemElements(): HTMLElement[] {
  if (!rootRef.value) return []
  return Array.from(rootRef.value.querySelectorAll<HTMLElement>(`.${ns.e('item')}`))
}

function removeWindowListeners() {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerCancel)
  window.removeEventListener('keydown', onDragKeydown)
}

function onPointerDown(index: number, event: PointerEvent) {
  if (props.disabled || !canDrag(index)) return
  if (event.pointerType === 'mouse' && event.button !== 0) return
  const target = event.target as HTMLElement | null
  // 按钮、链接、输入框等可交互元素保持各自行为，不进入拖拽
  if (target?.closest('button, a, input, textarea, select, [contenteditable="true"]')) return
  if (props.handleOnly && !target?.closest(`.${ns.e('handle')}`)) return

  const itemEl = event.currentTarget as HTMLElement
  const rect = itemEl.getBoundingClientRect()
  pending = {
    index,
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY,
    offsetX: event.clientX - rect.left,
    offsetY: event.clientY - rect.top,
    itemEl,
  }
  removeWindowListeners()
  window.addEventListener('pointermove', onPointerMove, { passive: false })
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerCancel)
  window.addEventListener('keydown', onDragKeydown)
}

function startDrag(p: PendingDrag, event: PointerEvent) {
  pending = null
  const rect = p.itemEl.getBoundingClientRect()
  const ghost = p.itemEl.cloneNode(true) as HTMLElement
  ghost.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'))
  ghost.classList.remove(ns.is('dragging'), ns.is('active'))
  ghost.classList.add(ns.e('ghost'))
  ghost.removeAttribute('tabindex')
  ghost.setAttribute('aria-hidden', 'true')
  ghost.style.width = `${rect.width}px`
  ghost.style.height = `${rect.height}px`
  const x = event.clientX - p.offsetX
  const y = event.clientY - p.offsetY
  ghost.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.02)`
  document.body.appendChild(ghost)
  document.body.classList.add(draggingClass)

  const origin = list.value.slice()
  session = {
    pointerId: p.pointerId,
    startIndex: p.index,
    index: p.index,
    offsetX: p.offsetX,
    offsetY: p.offsetY,
    width: rect.width,
    height: rect.height,
    ghost,
    origin,
  }
  previewList.value = origin.slice()
  draggingIndex.value = p.index
}

function updateDrag(event: PointerEvent) {
  const s = session
  if (!s) return
  event.preventDefault()
  const x = event.clientX - s.offsetX
  const y = event.clientY - s.offsetY
  s.ghost.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.02)`

  const els = itemElements()
  const current = displayList.value
  if (els.length !== current.length) return
  const rects = els.map((el) => {
    const rect = el.getBoundingClientRect()
    return props.horizontal ? { start: rect.left, end: rect.right } : { start: rect.top, end: rect.bottom }
  })
  const pointer = props.horizontal ? x + s.width / 2 : y + s.height / 2
  const target = getDropIndex(rects, s.index, pointer)
  if (target === s.index) return
  if (current[target]?.disabled) return
  const next = moveItem(current, s.index, target)
  s.index = target
  draggingIndex.value = target
  previewList.value = next
  emit('update:modelValue', next)
}

function onPointerMove(event: PointerEvent) {
  if (!session && !pending) return
  const pointerId = session?.pointerId ?? pending?.pointerId
  if (pointerId !== undefined && event.pointerId !== undefined && event.pointerId !== pointerId) return
  if (!session) {
    const p = pending
    if (!p) return
    if (Math.hypot(event.clientX - p.startX, event.clientY - p.startY) < 4) return
    startDrag(p, event)
    return
  }
  updateDrag(event)
}

function finishDrag(cancelled: boolean) {
  removeWindowListeners()
  const s = session
  pending = null
  session = null
  document.body.classList.remove(draggingClass)
  draggingIndex.value = null
  if (!s) return
  s.ghost.remove()
  if (cancelled) {
    if (s.index !== s.startIndex) emit('update:modelValue', s.origin.slice())
  } else if (s.index !== s.startIndex) {
    const final = displayList.value.slice()
    emit('change', final, { from: s.startIndex, to: s.index })
    emit('move', { from: s.startIndex, to: s.index, item: final[s.index] })
  }
  nextTick(() => {
    if (!session) previewList.value = null
  })
}

function onPointerUp(event: PointerEvent) {
  if (!session && !pending) return
  const pointerId = session?.pointerId ?? pending?.pointerId
  if (pointerId !== undefined && event.pointerId !== undefined && event.pointerId !== pointerId) return
  finishDrag(false)
}

function onPointerCancel(event: PointerEvent) {
  if (!session && !pending) return
  const pointerId = session?.pointerId ?? pending?.pointerId
  if (pointerId !== undefined && event.pointerId !== undefined && event.pointerId !== pointerId) return
  finishDrag(true)
}

function onDragKeydown(event: KeyboardEvent) {
  if (event.key !== 'Escape' || (!session && !pending)) return
  event.preventDefault()
  finishDrag(true)
}

function moveByKeyboard(index: number, delta: number) {
  if (!canDrag(index)) return
  const target = index + delta
  if (target < 0 || target >= list.value.length) return
  if (list.value[target]?.disabled) return
  const next = moveItem(list.value, index, target)
  commit(next, index, target)
  activeIndex.value = target
}

function onKeydown(index: number, event: KeyboardEvent) {
  const back = props.horizontal ? 'ArrowLeft' : 'ArrowUp'
  const forward = props.horizontal ? 'ArrowRight' : 'ArrowDown'
  if (event.key === back) {
    event.preventDefault()
    moveByKeyboard(index, -props.keyboardStep)
  } else if (event.key === forward) {
    event.preventDefault()
    moveByKeyboard(index, props.keyboardStep)
  } else if (event.key === 'Home') {
    event.preventDefault()
    moveByKeyboard(index, -index)
  } else if (event.key === 'End') {
    event.preventDefault()
    moveByKeyboard(index, list.value.length - 1 - index)
  }
}

onBeforeUnmount(() => {
  removeWindowListeners()
  document.body.classList.remove(draggingClass)
  if (session) {
    session.ghost.remove()
    session = null
  }
  pending = null
  previewList.value = null
})

defineExpose({ moveByKeyboard })
</script>

<template>
  <div
    ref="rootRef"
    :class="[
      ns.b(),
      ns.is('horizontal', horizontal),
      ns.is('disabled', disabled),
      ns.is('handle-only', handleOnly),
    ]"
  >
    <div v-if="displayList.length === 0" :class="ns.e('empty')">
      <slot name="empty">{{ emptyText }}</slot>
    </div>
    <TransitionGroup v-else :name="ns.b()" tag="ul" :class="ns.e('list')" role="list">
      <li
        v-for="(item, index) in displayList"
        :key="renderKey(item, index)"
        :class="[
          ns.e('item'),
          ns.is('dragging', draggingIndex === index),
          ns.is('disabled', item.disabled),
          ns.is('active', activeIndex === index),
        ]"
        draggable="false"
        role="listitem"
        :aria-grabbed="draggingIndex === index"
        :aria-disabled="disabled || item.disabled ? 'true' : undefined"
        tabindex="0"
        @pointerdown="onPointerDown(index, $event)"
        @dragstart.prevent
        @focus="activeIndex = index"
        @blur="activeIndex = null"
        @keydown="onKeydown(index, $event)"
      >
        <span :class="ns.e('handle')" aria-hidden="true">
          <xf-icon name="more-vertical" :size="16" />
        </span>

        <div :class="ns.e('content')">
          <slot :item="item" :index="index" :dragging="draggingIndex === index">
            <span :class="ns.e('label')">{{ itemLabel(item, index) }}</span>
          </slot>
        </div>

        <div :class="ns.e('actions')">
          <button
            type="button"
            :class="ns.e('action')"
            :disabled="disabled || item.disabled || index === 0"
            :aria-label="`上移 ${itemLabel(item, index)}`"
            title="上移"
            @click.stop="moveByKeyboard(index, -1)"
          >
            <xf-icon name="chevron-up" :size="14" />
          </button>
          <button
            type="button"
            :class="ns.e('action')"
            :disabled="disabled || item.disabled || index === displayList.length - 1"
            :aria-label="`下移 ${itemLabel(item, index)}`"
            title="下移"
            @click.stop="moveByKeyboard(index, 1)"
          >
            <xf-icon name="chevron-down" :size="14" />
          </button>
        </div>
      </li>
    </TransitionGroup>
  </div>
</template>
