<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useFormControl } from '../form/useFormControl'
import type { XfSliderMarks, XfSliderProps, XfSliderValue } from './slider'

defineOptions({ name: 'XfSlider' })

const props = withDefaults(defineProps<XfSliderProps>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  showTooltip: true,
  placement: 'top',
})

const emit = defineEmits<{
  'update:modelValue': [value: XfSliderValue]
  input: [value: XfSliderValue]
  change: [value: XfSliderValue]
}>()

const ns = useNamespace('slider')
const { disabled, size, notify } = useFormControl(props)
const runwayRef = ref<HTMLElement | null>(null)
const dragging = ref<0 | 1 | null>(null)
const hovering = ref<0 | 1 | null>(null)

const min = computed(() => Math.min(props.min, props.max))
const max = computed(() => Math.max(props.min, props.max))
const span = computed(() => max.value - min.value || 1)

function precisionOf(step: number) {
  const text = String(step)
  const index = text.indexOf('.')
  return index < 0 ? 0 : text.length - index - 1
}

function snap(raw: number) {
  const step = props.step > 0 ? props.step : 1
  const value = min.value + Math.round((raw - min.value) / step) * step
  const clamped = Math.min(max.value, Math.max(min.value, value))
  return Number(clamped.toFixed(precisionOf(step)))
}

const rangeMode = computed(() => props.range || Array.isArray(props.modelValue))

const pair = computed<[number, number]>(() => {
  if (Array.isArray(props.modelValue)) {
    const start = snap(Number(props.modelValue[0] ?? min.value))
    const end = snap(Number(props.modelValue[1] ?? start))
    return start <= end ? [start, end] : [end, start]
  }
  const value = snap(Number(props.modelValue ?? min.value))
  if (rangeMode.value) return [min.value, value]
  return [min.value, value]
})

const current = computed(() => (rangeMode.value ? pair.value : pair.value[1]))

function percent(value: number) {
  return ((value - min.value) / span.value) * 100
}

const barStyle = computed(() => {
  if (rangeMode.value) {
    const start = percent(pair.value[0])
    const end = percent(pair.value[1])
    if (props.vertical) {
      return { bottom: `${start}%`, height: `${end - start}%` }
    }
    return { left: `${start}%`, width: `${end - start}%` }
  }
  if (props.vertical) return { height: `${percent(pair.value[1])}%` }
  return { width: `${percent(pair.value[1])}%` }
})

const stops = computed(() => {
  if (!props.showStops) return []
  const step = props.step > 0 ? props.step : 1
  const points: number[] = []
  for (let value = min.value + step; value < max.value; value += step) {
    points.push(Number(value.toFixed(precisionOf(step))))
  }
  return points
})

const markItems = computed(() => {
  const source: XfSliderMarks = props.marks ?? {}
  return Object.keys(source)
    .map((key) => Number(key))
    .filter((value) => value >= min.value && value <= max.value)
    .sort((a, b) => a - b)
    .map((value) => ({ value, label: source[value], percent: percent(value) }))
})

const heightStyle = computed(() => {
  if (!props.vertical) return undefined
  const height = props.height ?? 200
  return { height: typeof height === 'number' ? `${height}px` : height }
})

function format(value: number) {
  return props.formatTooltip ? props.formatTooltip(value) : String(value)
}

function emitValue(next: [number, number], event: 'input' | 'change') {
  const value: XfSliderValue = rangeMode.value ? next : next[1]
  if (event === 'input') emit('update:modelValue', value)
  emit(event, value)
  if (event === 'change') notify('change')
}

function valueFromPointer(event: PointerEvent) {
  const runway = runwayRef.value
  if (!runway) return min.value
  const rect = runway.getBoundingClientRect()
  const ratio = props.vertical
    ? (rect.bottom - event.clientY) / rect.height
    : (event.clientX - rect.left) / rect.width
  return snap(min.value + Math.min(1, Math.max(0, ratio)) * span.value)
}

function nearestHandle(value: number): 0 | 1 {
  if (!rangeMode.value) return 1
  const dist0 = Math.abs(value - pair.value[0])
  const dist1 = Math.abs(value - pair.value[1])
  if (dist0 === dist1) return value < pair.value[0] ? 0 : 1
  return dist0 < dist1 ? 0 : 1
}

function setHandle(handle: 0 | 1, value: number, event: 'input' | 'change') {
  let next: [number, number]
  if (!rangeMode.value) {
    next = [min.value, value]
  } else if (handle === 0) {
    next = [Math.min(value, pair.value[1]), pair.value[1]]
  } else {
    next = [pair.value[0], Math.max(value, pair.value[0])]
  }
  emitValue(next, event)
}

function onPointerDown(event: PointerEvent, handle?: 0 | 1) {
  if (disabled.value) return
  event.preventDefault()
  const value = valueFromPointer(event)
  const active = handle ?? nearestHandle(value)
  dragging.value = active
  setHandle(active, value, 'input')
  window.addEventListener('pointermove', onPointerMove)
  window.addEventListener('pointerup', onPointerUp)
}

function onPointerMove(event: PointerEvent) {
  if (dragging.value === null || disabled.value) return
  setHandle(dragging.value, valueFromPointer(event), 'input')
}

function onPointerUp(event: PointerEvent) {
  if (dragging.value === null) return
  setHandle(dragging.value, valueFromPointer(event), 'change')
  dragging.value = null
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
}

function onKeydown(event: KeyboardEvent, handle: 0 | 1) {
  if (disabled.value) return
  const step = props.step > 0 ? props.step : 1
  const origin = rangeMode.value ? pair.value[handle] : pair.value[1]
  let next = origin
  if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = origin - step
  else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = origin + step
  else if (event.key === 'Home') next = min.value
  else if (event.key === 'End') next = max.value
  else return
  event.preventDefault()
  const snapped = snap(next)
  setHandle(handle, snapped, 'input')
  setHandle(handle, snapped, 'change')
}

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerUp)
})

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('disabled', disabled.value),
  ns.is('vertical', props.vertical),
  ns.is('range', rangeMode.value),
])

function thumbStyle(handle: 0 | 1) {
  const value = rangeMode.value ? pair.value[handle] : pair.value[1]
  const offset = `${percent(value)}%`
  return props.vertical ? { bottom: offset } : { left: offset }
}

function stopStyle(value: number) {
  const offset = `${percent(value)}%`
  return props.vertical ? { bottom: offset } : { left: offset }
}

function tooltipVisible(handle: 0 | 1) {
  if (!props.showTooltip) return false
  return dragging.value === handle || hovering.value === handle
}
</script>

<template>
  <div :class="classes" :style="heightStyle">
    <div ref="runwayRef" :class="ns.e('runway')" @pointerdown="onPointerDown($event)">
      <div :class="ns.e('bar')" :style="barStyle" />
      <span
        v-for="stop in stops"
        :key="stop"
        :class="ns.e('stop')"
        :style="stopStyle(stop)"
      />
      <button
        v-if="rangeMode"
        type="button"
        :class="[ns.e('thumb'), ns.is('dragging', dragging === 0)]"
        :style="thumbStyle(0)"
        role="slider"
        :aria-valuemin="min"
        :aria-valuemax="pair[1]"
        :aria-valuenow="pair[0]"
        :aria-disabled="disabled || undefined"
        :aria-orientation="vertical ? 'vertical' : 'horizontal'"
        :disabled="disabled"
        @pointerdown.stop="onPointerDown($event, 0)"
        @keydown="onKeydown($event, 0)"
        @mouseenter="hovering = 0"
        @mouseleave="hovering = hovering === 0 ? null : hovering"
      >
        <span v-show="tooltipVisible(0)" :class="[ns.e('tooltip'), ns.em('tooltip', placement)]">
          {{ format(pair[0]) }}
        </span>
      </button>
      <button
        type="button"
        :class="[ns.e('thumb'), ns.is('dragging', dragging === 1)]"
        :style="thumbStyle(1)"
        role="slider"
        :aria-valuemin="rangeMode ? pair[0] : min"
        :aria-valuemax="max"
        :aria-valuenow="pair[1]"
        :aria-disabled="disabled || undefined"
        :aria-orientation="vertical ? 'vertical' : 'horizontal'"
        :disabled="disabled"
        @pointerdown.stop="onPointerDown($event, 1)"
        @keydown="onKeydown($event, 1)"
        @mouseenter="hovering = 1"
        @mouseleave="hovering = hovering === 1 ? null : hovering"
      >
        <span v-show="tooltipVisible(1)" :class="[ns.e('tooltip'), ns.em('tooltip', placement)]">
          {{ format(pair[1]) }}
        </span>
      </button>
    </div>
    <div v-if="markItems.length" :class="ns.e('marks')">
      <span
        v-for="item in markItems"
        :key="item.value"
        :class="ns.e('mark')"
        :style="stopStyle(item.value)"
      >
        {{ item.label }}
      </span>
    </div>
  </div>
</template>
