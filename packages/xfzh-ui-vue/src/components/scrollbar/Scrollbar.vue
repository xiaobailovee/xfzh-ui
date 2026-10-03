<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import {
  scrollFromThumb,
  thumbOffset,
  thumbSize,
  toCssSize,
  type XfScrollbarProps,
} from './scrollbar'

defineOptions({ name: 'XfScrollbar' })

const props = withDefaults(defineProps<XfScrollbarProps>(), {
  native: false,
  always: false,
  noresize: false,
  minSize: 20,
  size: 'md',
  theme: 'default',
  tag: 'div',
})

const emit = defineEmits<{
  scroll: [payload: { scrollTop: number; scrollLeft: number }]
}>()

const ns = useNamespace('scrollbar')
const wrapRef = ref<HTMLElement | null>(null)
const viewRef = ref<HTMLElement | null>(null)
const hover = ref(false)
const metrics = ref({
  clientWidth: 0,
  clientHeight: 0,
  scrollWidth: 0,
  scrollHeight: 0,
  scrollLeft: 0,
  scrollTop: 0,
})
const dragging = ref<'x' | 'y' | null>(null)
let start = 0
let startScroll = 0
let observer: ResizeObserver | null = null

const wrapStyle = computed(() => {
  const next: Record<string, string> = {}
  const height = toCssSize(props.height)
  const maxHeight = toCssSize(props.maxHeight)
  if (height) next.height = height
  if (maxHeight) next.maxHeight = maxHeight
  if (typeof props.wrapStyle === 'string') return [next, props.wrapStyle]
  return { ...next, ...(props.wrapStyle ?? {}) }
})

function update() {
  const wrap = wrapRef.value
  if (!wrap) return
  metrics.value = {
    clientWidth: wrap.clientWidth,
    clientHeight: wrap.clientHeight,
    scrollWidth: wrap.scrollWidth,
    scrollHeight: wrap.scrollHeight,
    scrollLeft: wrap.scrollLeft,
    scrollTop: wrap.scrollTop,
  }
}

function onScroll() {
  update()
  emit('scroll', { scrollTop: metrics.value.scrollTop, scrollLeft: metrics.value.scrollLeft })
}

const barY = computed(() => {
  const { clientHeight, scrollHeight, scrollTop } = metrics.value
  const track = clientHeight
  const thumb = thumbSize(track, clientHeight, scrollHeight, props.minSize)
  return {
    visible: scrollHeight - clientHeight > 1,
    thumb,
    offset: thumbOffset(track, thumb, clientHeight, scrollHeight, scrollTop),
  }
})

const barX = computed(() => {
  const { clientWidth, scrollWidth, scrollLeft } = metrics.value
  const track = clientWidth
  const thumb = thumbSize(track, clientWidth, scrollWidth, props.minSize)
  return {
    visible: scrollWidth - clientWidth > 1,
    thumb,
    offset: thumbOffset(track, thumb, clientWidth, scrollWidth, scrollLeft),
  }
})

function beginDrag(axis: 'x' | 'y', event: PointerEvent) {
  const wrap = wrapRef.value
  if (!wrap || props.native) return
  event.preventDefault()
  dragging.value = axis
  start = axis === 'y' ? event.clientY : event.clientX
  startScroll = axis === 'y' ? wrap.scrollTop : wrap.scrollLeft
  window.addEventListener('pointermove', onDrag)
  window.addEventListener('pointerup', endDrag)
}

function onDrag(event: PointerEvent) {
  const wrap = wrapRef.value
  if (!wrap || !dragging.value) return
  if (dragging.value === 'y') {
    const delta = event.clientY - start
    wrap.scrollTop = scrollFromThumb(
      metrics.value.clientHeight,
      barY.value.thumb,
      metrics.value.clientHeight,
      metrics.value.scrollHeight,
      thumbOffset(
        metrics.value.clientHeight,
        barY.value.thumb,
        metrics.value.clientHeight,
        metrics.value.scrollHeight,
        startScroll,
      ) + delta,
    )
  } else {
    const delta = event.clientX - start
    wrap.scrollLeft = scrollFromThumb(
      metrics.value.clientWidth,
      barX.value.thumb,
      metrics.value.clientWidth,
      metrics.value.scrollWidth,
      thumbOffset(
        metrics.value.clientWidth,
        barX.value.thumb,
        metrics.value.clientWidth,
        metrics.value.scrollWidth,
        startScroll,
      ) + delta,
    )
  }
}

function endDrag() {
  dragging.value = null
  window.removeEventListener('pointermove', onDrag)
  window.removeEventListener('pointerup', endDrag)
}

function clickTrack(axis: 'x' | 'y', event: PointerEvent) {
  const wrap = wrapRef.value
  const track = event.currentTarget as HTMLElement | null
  if (!wrap || !track || (event.target as HTMLElement).closest(`.${ns.e('thumb')}`)) return
  const rect = track.getBoundingClientRect()
  if (axis === 'y') {
    const offset = event.clientY - rect.top - barY.value.thumb / 2
    wrap.scrollTop = scrollFromThumb(
      metrics.value.clientHeight,
      barY.value.thumb,
      metrics.value.clientHeight,
      metrics.value.scrollHeight,
      offset,
    )
  } else {
    const offset = event.clientX - rect.left - barX.value.thumb / 2
    wrap.scrollLeft = scrollFromThumb(
      metrics.value.clientWidth,
      barX.value.thumb,
      metrics.value.clientWidth,
      metrics.value.scrollWidth,
      offset,
    )
  }
}

function setScrollTop(value: number) {
  if (wrapRef.value) wrapRef.value.scrollTop = value
}

function setScrollLeft(value: number) {
  if (wrapRef.value) wrapRef.value.scrollLeft = value
}

function scrollTo(options: ScrollToOptions | number, y?: number) {
  if (!wrapRef.value) return
  if (typeof options === 'number') {
    wrapRef.value.scrollTo(options, y ?? 0)
    return
  }
  wrapRef.value.scrollTo(options)
}

defineExpose({ wrapRef, update, setScrollTop, setScrollLeft, scrollTo })

onMounted(() => {
  nextTick(update)
  if (!props.noresize && typeof ResizeObserver !== 'undefined') {
    observer = new ResizeObserver(() => update())
    if (wrapRef.value) observer.observe(wrapRef.value)
    if (viewRef.value) observer.observe(viewRef.value)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
  endDrag()
})

watch(
  () => [props.height, props.maxHeight, props.native],
  () => nextTick(update),
)

const classes = computed(() => [
  ns.b(),
  ns.m(props.size),
  ns.m(props.theme),
  ns.is('native', props.native),
  ns.is('always', props.always),
  ns.is('hover', hover.value || Boolean(dragging.value)),
  ns.is('both', barX.value.visible && barY.value.visible),
])
</script>

<template>
  <div
    :class="classes"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
  >
    <div
      ref="wrapRef"
      :class="[ns.e('wrap'), wrapClass, ns.is('hidden-native', !native)]"
      :style="wrapStyle"
      @scroll="onScroll"
    >
      <component :is="tag" ref="viewRef" :class="[ns.e('view'), viewClass]" :style="viewStyle">
        <slot />
      </component>
    </div>
    <template v-if="!native">
      <div
        v-show="barY.visible"
        :class="[ns.e('bar'), ns.em('bar', 'vertical')]"
        @pointerdown="clickTrack('y', $event)"
      >
        <div
          :class="[ns.e('thumb'), ns.is('dragging', dragging === 'y')]"
          :style="{ height: `${barY.thumb}px`, transform: `translateY(${barY.offset}px)` }"
          @pointerdown.stop="beginDrag('y', $event)"
        />
      </div>
      <div
        v-show="barX.visible"
        :class="[ns.e('bar'), ns.em('bar', 'horizontal')]"
        @pointerdown="clickTrack('x', $event)"
      >
        <div
          :class="[ns.e('thumb'), ns.is('dragging', dragging === 'x')]"
          :style="{ width: `${barX.thumb}px`, transform: `translateX(${barX.offset}px)` }"
          @pointerdown.stop="beginDrag('x', $event)"
        />
      </div>
    </template>
  </div>
</template>
