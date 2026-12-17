<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { listHeight, toCssHeight, visibleRange, type XfVirtualListProps } from './virtual-list'

defineOptions({ name: 'XfVirtualList' })

const props = withDefaults(defineProps<XfVirtualListProps>(), {
  items: () => [],
  itemHeight: 40,
  height: 320,
  overscan: 5,
  itemKey: undefined,
  emptyText: '暂无数据',
})

const emit = defineEmits<{
  scroll: [payload: { scrollTop: number; index: number }]
}>()

const ns = useNamespace('virtual-list')
const scrollerRef = ref<HTMLElement | null>(null)
const scrollTop = ref(0)
const viewportHeight = ref(typeof props.height === 'number' ? props.height : 320)
let observer: ResizeObserver | null = null

const total = computed(() => props.items.length)
const totalHeight = computed(() => listHeight(total.value, props.itemHeight))

const range = computed(() => visibleRange(scrollTop.value, viewportHeight.value, props.itemHeight, total.value, props.overscan))
const rendered = computed(() => {
  const out: Array<{ item: unknown; index: number; key: string | number }> = []
  for (let index = range.value.start; index < range.value.end; index++) {
    const item = props.items[index]
    out.push({
      item,
      index,
      key: props.itemKey ? props.itemKey(item, index) : index,
    })
  }
  return out
})
const offsetY = computed(() => range.value.start * props.itemHeight)

const scrollerStyle = computed(() => ({ height: toCssHeight(props.height) }))

function onScroll(event: Event) {
  const el = event.target as HTMLElement
  scrollTop.value = el.scrollTop
  const index = Math.min(total.value - 1, Math.floor(el.scrollTop / Math.max(1, props.itemHeight)))
  emit('scroll', { scrollTop: el.scrollTop, index: Math.max(0, index) })
}

function measure() {
  const el = scrollerRef.value
  if (el && el.clientHeight > 0) viewportHeight.value = el.clientHeight
}

function scrollToIndex(index: number, align: 'start' | 'center' | 'end' = 'start') {
  const el = scrollerRef.value
  if (!el) return
  const clamped = Math.max(0, Math.min(total.value - 1, index))
  const itemTop = clamped * props.itemHeight
  let top = itemTop
  if (align === 'center') top = itemTop - (viewportHeight.value - props.itemHeight) / 2
  if (align === 'end') top = itemTop - viewportHeight.value + props.itemHeight
  el.scrollTop = Math.max(0, top)
  scrollTop.value = el.scrollTop
}

function scrollToTop() {
  const el = scrollerRef.value
  if (!el) return
  el.scrollTop = 0
  scrollTop.value = 0
}

watch(
  () => props.height,
  () => {
    nextTick(() => {
      measure()
      if (scrollerRef.value) scrollerRef.value.style.height = toCssHeight(props.height)
    })
  },
)

onMounted(() => {
  measure()
  if (typeof ResizeObserver !== 'undefined' && scrollerRef.value) {
    observer = new ResizeObserver(measure)
    observer.observe(scrollerRef.value)
  }
})

onBeforeUnmount(() => observer?.disconnect())

defineExpose({ scrollToIndex, scrollToTop, scrollerRef })
</script>

<template>
  <div ref="scrollerRef" :class="ns.b()" :style="scrollerStyle" @scroll="onScroll">
    <div v-if="total === 0" :class="ns.e('empty')">
      <slot name="empty">{{ emptyText }}</slot>
    </div>
    <div v-else :class="ns.e('spacer')" :style="{ height: `${totalHeight}px` }">
      <div :class="ns.e('window')" :style="{ transform: `translateY(${offsetY}px)` }">
        <div
          v-for="entry in rendered"
          :key="entry.key"
          :class="ns.e('item')"
          :style="{ height: `${itemHeight}px` }"
          role="listitem"
        >
          <slot :item="entry.item" :index="entry.index" :key-value="entry.key">{{ entry.item }}</slot>
        </div>
      </div>
    </div>
  </div>
</template>
