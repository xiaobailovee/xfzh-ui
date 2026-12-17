<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { itemKeyOf, moveItem, type XfSortableItem, type XfSortableKey, type XfSortableListProps } from './sortable-list'

defineOptions({ name: 'XfSortableList' })

const props = withDefaults(defineProps<XfSortableListProps>(), {
  modelValue: () => [],
  horizontal: false,
  handleOnly: true,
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
const draggingIndex = ref<number | null>(null)
const overIndex = ref<number | null>(null)
const activeIndex = ref<number | null>(null)

const list = computed(() => props.modelValue ?? [])

function commit(next: XfSortableItem[], from: number, to: number) {
  emit('update:modelValue', next)
  emit('change', next, { from, to })
  emit('move', { from, to, item: next[to] })
}

function canDrag(index: number): boolean {
  if (props.disabled) return false
  return !list.value[index]?.disabled
}

function onDragStart(index: number, event: DragEvent) {
  if (!canDrag(index)) {
    event.preventDefault()
    return
  }
  draggingIndex.value = index
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', String(itemKeyOf(list.value[index], index)))
  }
}

function onDragEnd() {
  draggingIndex.value = null
  overIndex.value = null
}

function onDragOver(index: number, event: DragEvent) {
  if (draggingIndex.value === null) return
  if (!canDrag(index) && index !== draggingIndex.value) return
  event.preventDefault()
  if (event.dataTransfer) event.dataTransfer.dropEffect = 'move'
  if (overIndex.value !== index) overIndex.value = index
}

function onDrop(index: number, event: DragEvent) {
  event.preventDefault()
  const from = draggingIndex.value
  draggingIndex.value = null
  overIndex.value = null
  if (from === null || from === index) return
  if (!canDrag(index)) return
  const next = moveItem(list.value, from, index)
  commit(next, from, index)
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

function itemLabel(item: XfSortableItem, index: number): string {
  return item.label ?? String(itemKeyOf(item, index))
}

function keyOf(item: XfSortableItem, index: number): XfSortableKey {
  return itemKeyOf(item, index)
}

defineExpose({ moveByKeyboard })
</script>

<template>
  <div :class="[ns.b(), ns.is('horizontal', horizontal), ns.is('disabled', disabled)]">
    <div v-if="list.length === 0" :class="ns.e('empty')">
      <slot name="empty">{{ emptyText }}</slot>
    </div>
    <ul v-else :class="ns.e('list')" role="list">
      <li
        v-for="(item, index) in list"
        :key="keyOf(item, index)"
        :class="[
          ns.e('item'),
          ns.is('dragging', draggingIndex === index),
          ns.is('over', overIndex === index && draggingIndex !== index),
          ns.is('disabled', item.disabled),
          ns.is('active', activeIndex === index),
        ]"
        :draggable="!disabled && (handleOnly ? false : !item.disabled)"
        role="listitem"
        :aria-grabbed="draggingIndex === index"
        @dragstart="(event: DragEvent) => !handleOnly && onDragStart(index, event)"
        @dragover="onDragOver(index, $event)"
        @drop="onDrop(index, $event)"
        @dragend="onDragEnd"
        @focus="activeIndex = index"
        @blur="activeIndex = null"
        @keydown="onKeydown(index, $event)"
        tabindex="0"
      >
        <span
          v-if="handleOnly"
          :class="ns.e('handle')"
          :draggable="!disabled && !item.disabled"
          role="button"
          :aria-label="`拖动排序 ${itemLabel(item, index)}`"
          @dragstart="onDragStart(index, $event)"
          @dragend="onDragEnd"
        >
          <xf-icon name="more-vertical" :size="16" />
        </span>
        <span v-else :class="ns.e('handle')" aria-hidden="true">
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
            :disabled="disabled || item.disabled || index === list.length - 1"
            :aria-label="`下移 ${itemLabel(item, index)}`"
            title="下移"
            @click.stop="moveByKeyboard(index, 1)"
          >
            <xf-icon name="chevron-down" :size="14" />
          </button>
        </div>
      </li>
    </ul>
  </div>
</template>
