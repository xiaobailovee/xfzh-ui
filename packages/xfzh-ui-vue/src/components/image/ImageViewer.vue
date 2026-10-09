<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'

defineOptions({ name: 'XfImageViewer' })

const props = defineProps<{
  list: string[]
  index: number
  zIndex: number
  origin?: { left: number; top: number; width: number; height: number } | null
  leaving?: boolean
}>()

const emit = defineEmits<{
  close: []
  closed: []
  'update:index': [index: number]
}>()

const LEAVE_DURATION = 200

const ns = useNamespace('image-viewer')
const current = ref(props.index)
const scale = ref(1)
const rotate = ref(0)
const tx = ref(0)
const ty = ref(0)
const dragging = ref(false)
const entered = ref(false)
const zoomRef = ref<HTMLElement | null>(null)
const imgRef = ref<HTMLImageElement | null>(null)
  let dragOrigin = { x: 0, y: 0, px: 0, py: 0 }
let leaveTimer: number | undefined
let enterFallback: number | undefined

const src = computed(() => props.list[current.value] ?? '')
const fitScale = ref(1)
const displayScale = computed(() => scale.value * fitScale.value)
const percent = computed(() => `${Math.round(displayScale.value * 100)}%`)
const imageStyle = computed(() => ({
  transform: `translate(${tx.value}px, ${ty.value}px) scale(${displayScale.value}) rotate(${rotate.value}deg)`,
}))

function valid(rect: { width: number; height: number }) {
  return rect.width > 0 && rect.height > 0
}

/** 旋转后宽高互换，按当前角度算出刚好完整显示的比例 */
function updateFit() {
  const img = imgRef.value
  if (!img || !img.naturalWidth || !img.naturalHeight) {
    fitScale.value = 1
    return
  }
  const maxW = window.innerWidth * 0.8
  const maxH = window.innerHeight * 0.8
  const base = Math.min(maxW / img.naturalWidth, maxH / img.naturalHeight, 1)
  const w0 = img.naturalWidth * base
  const h0 = img.naturalHeight * base
  const quarter = ((Math.round(rotate.value / 90) % 4) + 4) % 4
  const effW = quarter % 2 === 1 ? h0 : w0
  const effH = quarter % 2 === 1 ? w0 : h0
  fitScale.value = Math.round(Math.min(1, maxW / effW, maxH / effH) * 10000) / 10000
}

function applyFlipFrom() {
  const node = zoomRef.value
  if (!node || entered.value || !valid(props.origin ?? { width: 0, height: 0 })) return
  const target = node.getBoundingClientRect()
  if (!valid(target)) return
  const rect = props.origin!
  node.style.transition = 'none'
  node.style.transformOrigin = 'top left'
  node.style.transform = `translate(${rect.left - target.left}px, ${rect.top - target.top}px) scale(${rect.width / target.width}, ${rect.height / target.height})`
  node.getBoundingClientRect()
  node.style.transition = ''
  requestAnimationFrame(() => {
    node.style.transform = ''
    node.style.transformOrigin = ''
  })
  entered.value = true
}

function tryEnter() {
  if (entered.value) return
  if (!valid(props.origin ?? { width: 0, height: 0 })) {
    entered.value = true
    return
  }
  const img = imgRef.value
  if (!img) {
    entered.value = true
  } else if (img.complete && img.naturalWidth > 0) {
    updateFit()
    applyFlipFrom()
  } else {
    img.addEventListener('load', () => applyFlipFrom(), { once: true })
    img.addEventListener('error', () => {
      entered.value = true
    }, { once: true })
  }
}

function onLeave() {
  const node = zoomRef.value
  if (node && valid(props.origin ?? { width: 0, height: 0 })) {
    node.style.transformOrigin = 'top left'
    node.style.transitionDuration = `${LEAVE_DURATION}ms`
    const from = node.getBoundingClientRect()
    const rect = props.origin!
    if (valid(from)) {
      node.style.transform = `translate(${rect.left - from.left}px, ${rect.top - from.top}px) scale(${rect.width / from.width}, ${rect.height / from.height})`
    }
  }
  const img = imgRef.value
  if (img) img.style.transform = ''
  leaveTimer = window.setTimeout(() => emit('closed'), LEAVE_DURATION)
}

function clearTimer() {
  if (leaveTimer) {
    window.clearTimeout(leaveTimer)
    leaveTimer = undefined
  }
  if (enterFallback) {
    window.clearTimeout(enterFallback)
    enterFallback = undefined
  }
}

function resetTransform() {
  scale.value = 1
  rotate.value = 0
  tx.value = 0
  ty.value = 0
}

function resetSize() {
  scale.value = 1
  tx.value = 0
  ty.value = 0
}

function zoom(delta: number) {
  scale.value = Math.min(5, Math.max(0.2, Math.round((scale.value + delta) * 100) / 100))
}

function step(delta: number) {
  if (props.list.length < 2) return
  current.value = (current.value + delta + props.list.length) % props.list.length
  emit('update:index', current.value)
  resetTransform()
}

function onKey(event: KeyboardEvent) {
  if (props.leaving) return
  if (event.key === 'Escape') emit('close')
  else if (event.key === 'ArrowLeft') step(-1)
  else if (event.key === 'ArrowRight') step(1)
}

function onWheel(event: WheelEvent) {
  zoom(event.deltaY < 0 ? 0.2 : -0.2)
}

function onPointerDown(event: PointerEvent) {
  if (props.leaving) return
  dragging.value = true
  const node = event.currentTarget as HTMLElement
  node.setPointerCapture(event.pointerId)
  dragOrigin = { x: event.clientX, y: event.clientY, px: tx.value, py: ty.value }
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value) return
  tx.value = dragOrigin.px + event.clientX - dragOrigin.x
  ty.value = dragOrigin.py + event.clientY - dragOrigin.y
}

function onPointerUp() {
  dragging.value = false
}

watch(
  () => props.index,
  (value) => {
    current.value = value
  },
)

watch(rotate, updateFit)

watch(current, () => {
  nextTick(() => {
    const img = imgRef.value
    if (!img) return
    if (img.complete && img.naturalWidth > 0) updateFit()
    else img.addEventListener('load', updateFit, { once: true })
  })
})

watch(
  () => props.leaving,
  (value) => {
    if (value) onLeave()
  },
)

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', updateFit)
  nextTick(tryEnter)
  enterFallback = window.setTimeout(() => {
    entered.value = true
  }, 600)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', updateFit)
  clearTimer()
})
</script>

<template>
  <div
    :class="[ns.b(), ns.is('enter', !entered), ns.is('leaving', leaving)]"
    role="dialog"
    aria-modal="true"
    aria-label="图片预览"
    :style="{ zIndex }"
    @pointerdown.self="emit('close')"
  >
    <button v-if="list.length > 1" type="button" :class="[ns.e('nav'), ns.em('nav', 'prev')]" aria-label="上一张" @click="step(-1)">
      <xf-icon name="chevron-left" :size="22" />
    </button>
    <div ref="zoomRef" :class="ns.e('zoom')">
      <img
        ref="imgRef"
        :class="[ns.e('img'), ns.is('dragging', dragging)]"
        :src="src"
        alt=""
        draggable="false"
        :style="imageStyle"
        @pointerdown.stop="onPointerDown"
        @pointermove="onPointerMove"
        @pointerup="onPointerUp"
        @pointercancel="onPointerUp"
        @wheel.prevent="onWheel"
      />
    </div>
    <button v-if="list.length > 1" type="button" :class="[ns.e('nav'), ns.em('nav', 'next')]" aria-label="下一张" @click="step(1)">
      <xf-icon name="chevron-right" :size="22" />
    </button>
    <div :class="ns.e('bar')" @pointerdown.stop>
      <button type="button" :class="ns.e('btn')" aria-label="缩小" :disabled="scale <= 0.2" @click="zoom(-0.2)"><xf-icon name="zoom-out" :size="18" /></button>
      <span :class="ns.e('percent')">{{ percent }}</span>
      <button type="button" :class="ns.e('btn')" aria-label="放大" :disabled="scale >= 5" @click="zoom(0.2)"><xf-icon name="zoom-in" :size="18" /></button>
      <button type="button" :class="ns.e('btn')" aria-label="重置大小" @click="resetSize"><xf-icon name="refresh-cw" :size="18" /></button>
      <button type="button" :class="ns.e('btn')" aria-label="向左旋转" @click="rotate -= 90"><xf-icon name="rotate-ccw" :size="18" /></button>
      <button type="button" :class="ns.e('btn')" aria-label="向右旋转" @click="rotate += 90"><xf-icon name="rotate-cw" :size="18" /></button>
      <button type="button" :class="ns.e('btn')" aria-label="关闭" @click="emit('close')"><xf-icon name="close" :size="18" /></button>
    </div>
  </div>
</template>
