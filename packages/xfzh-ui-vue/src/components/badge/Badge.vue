<script setup lang="ts">
import { computed, onBeforeUnmount, ref, useSlots } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useZIndex } from '../../composables/useZIndex'

defineOptions({ name: 'XfBadge' })

const props = withDefaults(
  defineProps<{
    value?: number | string
    max?: number
    dot?: boolean
    hidden?: boolean
    type?: 'primary' | 'success' | 'warning' | 'danger' | 'info'
    offset?: [number, number]
    draggable?: boolean
  }>(),
  { type: 'danger' },
)

const emit = defineEmits<{
  read: []
}>()

const ns = useNamespace('badge')
const slots = useSlots()

const content = computed(() => {
  if (props.dot || props.hidden) return ''
  const value = props.value
  if (value == null || value === '') return ''
  if (typeof value === 'number' && props.max != null && value > props.max) return `${props.max}+`
  return String(value)
})

const wrapped = computed(() => Boolean(slots.default))
// Only show the sup when there is something to show: a wrapped child on its own
// must not render an empty dot. The wrapper div still renders for positioning.
const hasSup = computed(() => !props.hidden && (props.dot || Boolean(content.value)))
const supStyle = computed(() => {
  const [x = 0, y = 0] = props.offset ?? []
  if (!x && !y) return undefined
  return { right: `${-x}px`, top: `${-y}px` }
})

/** 拖多远算脱离 */
const DETACH_DISTANCE = 56
const RETURN_DURATION = 320
const PUFF_DURATION = 440

const supRef = ref<HTMLElement | null>(null)
const dragging = ref(false)
const detached = ref(false)
const returning = ref(false)
const puffing = ref(false)
const dragX = ref(0)
const dragY = ref(0)
const anchor = ref({ x: 0, y: 0 })
const dragColor = ref('')
const dragZ = ref(0)
const puffs = ref<{ x: number; y: number; dx: number; dy: number; size: number; duration: number }[]>([])
const { next } = useZIndex()
let grabX = 0
let grabY = 0
let returnTimer: number | undefined
let puffTimer: number | undefined

function onPointerDown(event: PointerEvent) {
  if (!props.draggable || props.hidden || dragging.value) return
  if (event.pointerType === 'mouse' && event.button !== 0) return
  const sup = supRef.value
  if (!sup) return
  const rect = sup.getBoundingClientRect()
  anchor.value = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
  grabX = event.clientX - anchor.value.x
  grabY = event.clientY - anchor.value.y
  dragX.value = anchor.value.x
  dragY.value = anchor.value.y
  dragColor.value = getComputedStyle(sup).backgroundColor
  dragZ.value = next()
  detached.value = false
  returning.value = false
  puffing.value = false
  dragging.value = true
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
  window.addEventListener('pointercancel', onPointerUp)
  event.preventDefault()
}

function onPointerMove(event: PointerEvent) {
  if (!dragging.value || returning.value || puffing.value) return
  dragX.value = event.clientX - grabX
  dragY.value = event.clientY - grabY
  const dx = dragX.value - anchor.value.x
  const dy = dragY.value - anchor.value.y
  detached.value = Math.hypot(dx, dy) > DETACH_DISTANCE
}

function onPointerUp() {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
  if (!dragging.value || returning.value || puffing.value) return
  if (detached.value) {
    spawnPuffs()
    puffing.value = true
    puffTimer = window.setTimeout(() => {
      puffing.value = false
      dragging.value = false
      emit('read')
    }, PUFF_DURATION)
  } else {
    returning.value = true
    dragX.value = anchor.value.x
    dragY.value = anchor.value.y
    returnTimer = window.setTimeout(() => {
      dragging.value = false
      returning.value = false
    }, RETURN_DURATION + 60)
  }
}

/** 已读散开的烟雾粒子：绕一圈向外飞散并淡出 */
function spawnPuffs() {
  const count = 7
  puffs.value = Array.from({ length: count }, (_, i) => {
    const angle = ((Math.PI * 2 * i) / count) + (i % 2 ? 0.22 : -0.16)
    const dist = 16 + (i % 3) * 8
    return {
      x: dragX.value,
      y: dragY.value,
      dx: Math.round(Math.cos(angle) * dist),
      dy: Math.round(Math.sin(angle) * dist),
      size: 4 + (i % 3) * 2,
      duration: PUFF_DURATION - (i % 3) * 50,
    }
  })
}

function puffStyle(puff: { dx: number; dy: number; size: number; duration: number; x: number; y: number }) {
  return {
    left: `${puff.x}px`,
    top: `${puff.y}px`,
    width: `${puff.size}px`,
    height: `${puff.size}px`,
    background: dragColor.value,
    zIndex: dragZ.value,
    animationDuration: `${puff.duration}ms`,
    '--xf-puff-x': `${puff.dx}px`,
    '--xf-puff-y': `${puff.dy}px`,
  }
}

function clearTimers() {
  if (returnTimer) window.clearTimeout(returnTimer)
  if (puffTimer) window.clearTimeout(puffTimer)
  returnTimer = undefined
  puffTimer = undefined
}

/** 黏液连接：锚点与角标之间的一条拉长的胶体 */
const slimePath = computed(() => {
  const a = anchor.value
  const b = { x: dragX.value, y: dragY.value }
  const dx = b.x - a.x
  const dy = b.y - a.y
  const dist = Math.hypot(dx, dy)
  if (dist < 0.01) return ''
  const ux = dx / dist
  const uy = dy / dist
  const px = -uy
  const py = ux
  const r1 = 6
  const r2 = 10
  const c = Math.min(dist * 0.45, 40)
  const c1x = a.x + ux * c
  const c1y = a.y + uy * c
  const c2x = b.x - ux * c
  const c2y = b.y - uy * c
  const f = (n: number) => Math.round(n * 100) / 100
  return [
    `M ${f(a.x + px * r1)} ${f(a.y + py * r1)}`,
    `C ${f(c1x + px * r1)} ${f(c1y + py * r1)} ${f(c2x + px * r2)} ${f(c2y + py * r2)} ${f(b.x + px * r2)} ${f(b.y + py * r2)}`,
    `L ${f(b.x - px * r2)} ${f(b.y - py * r2)}`,
    `C ${f(c2x - px * r2)} ${f(c2y - py * r2)} ${f(c1x - px * r1)} ${f(c1y - py * r1)} ${f(a.x - px * r1)} ${f(a.y - py * r1)}`,
    'Z',
  ].join(' ')
})

const floatStyle = computed(() => ({
  position: 'fixed' as const,
  left: '0',
  top: '0',
  zIndex: dragZ.value,
  transform: `translate3d(${dragX.value}px, ${dragY.value}px, 0) translate(-50%, -50%)`,
  transition: returning.value ? `transform ${RETURN_DURATION}ms cubic-bezier(0.34, 1.56, 0.64, 1)` : 'none',
}))

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
  window.removeEventListener('pointercancel', onPointerUp)
  clearTimers()
})
</script>

<template>
  <div v-if="wrapped" :class="ns.b()">
    <slot />
    <sup
      v-if="hasSup"
      ref="supRef"
      :class="[ns.e('sup'), ns.m(type), ns.is('dot', dot), ns.is('draggable', draggable), ns.is('dragging', dragging)]"
      :style="supStyle"
      @pointerdown="onPointerDown"
    >{{ dot ? '' : content }}</sup>
  </div>
  <sup
    v-else-if="hasSup"
    ref="supRef"
    :class="[ns.e('sup'), ns.m(type), ns.em('sup', 'standalone'), ns.is('dot', dot)]"
    :style="supStyle"
  >{{ dot ? '' : content }}</sup>
  <Teleport to="body">
    <svg
      v-if="dragging"
      :class="ns.e('slime')"
      :style="{ zIndex: dragZ }"
      aria-hidden="true"
    >
      <path :d="slimePath" :fill="dragColor" :style="{ opacity: detached ? 0 : 1 }" />
      <circle :cx="anchor.x" :cy="anchor.y" :r="detached ? 0 : 6" :fill="dragColor" />
    </svg>
    <span
      v-if="dragging && !puffing"
      :class="[ns.e('sup'), ns.e('floating'), ns.m(type), ns.is('dot', dot)]"
      :style="floatStyle"
    >{{ dot ? '' : content }}</span>
    <i
      v-for="(puff, index) in puffing ? puffs : []"
      :key="index"
      :class="ns.e('puff')"
      :style="puffStyle(puff)"
    />
  </Teleport>
</template>
