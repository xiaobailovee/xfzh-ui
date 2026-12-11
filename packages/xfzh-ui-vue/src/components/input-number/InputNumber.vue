<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import type { XfInputNumberProps } from './input-number'

defineOptions({ name: 'XfInputNumber' })

const props = withDefaults(defineProps<XfInputNumberProps>(), {
  modelValue: null,
  step: 1,
  controls: true,
  placeholder: '请输入',
})

const emit = defineEmits<{
  'update:modelValue': [value: number | null]
  change: [value: number | null]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const ns = useNamespace('input-number')
const { disabled, size, status, notify } = useFormControl(props)
const inputRef = ref<HTMLInputElement | null>(null)
const editing = ref(false)
const text = ref('')
// Handles are typed against the platform timers, not `number`: the value comes
// from window.setTimeout/setInterval and must stay cleared on unmount.
let holdTimer: ReturnType<typeof setTimeout> | undefined
let repeatTimer: ReturnType<typeof setInterval> | undefined

function decimalsOf(step: number) {
  const textStep = String(step)
  const index = textStep.indexOf('.')
  return index < 0 ? 0 : textStep.length - index - 1
}

function round(value: number) {
  const digits = props.precision ?? decimalsOf(props.step)
  const factor = 10 ** digits
  return Math.round(value * factor) / factor
}

function clamp(value: number) {
  let next = value
  if (props.min !== undefined) next = Math.max(props.min, next)
  if (props.max !== undefined) next = Math.min(props.max, next)
  if (props.stepStrictly) {
    const origin = props.min ?? 0
    next = origin + Math.round((next - origin) / props.step) * props.step
  }
  return round(next)
}

function format(value: number | null | undefined) {
  if (value === null || value === undefined || Number.isNaN(value)) return ''
  if (props.precision !== undefined) return value.toFixed(props.precision)
  return String(value)
}

watch(
  () => props.modelValue,
  (value) => {
    if (!editing.value) text.value = format(value)
  },
  { immediate: true },
)

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('disabled', disabled.value),
  ns.is('error', status.value === 'error'),
  ns.is('success', status.value === 'success'),
])

function commit(raw: string, fromStep = false) {
  if (raw.trim() === '') {
    emit('update:modelValue', null)
    emit('change', null)
    notify('change')
    text.value = ''
    return
  }
  const numeric = Number(raw)
  if (Number.isNaN(numeric)) {
    text.value = format(props.modelValue)
    return
  }
  const next = clamp(numeric)
  emit('update:modelValue', next)
  if (!fromStep) emit('change', next)
  notify('change')
  text.value = format(next)
}

function current() {
  if (typeof props.modelValue === 'number') return props.modelValue
  return props.min ?? 0
}

function stepBy(direction: 1 | -1) {
  if (disabled.value || props.readonly) return
  const next = clamp(current() + props.step * direction)
  if (props.min !== undefined && next < props.min) return
  if (props.max !== undefined && next > props.max) return
  emit('update:modelValue', next)
  emit('change', next)
  notify('change')
  text.value = format(next)
}

function stopHold() {
  window.clearTimeout(holdTimer)
  window.clearInterval(repeatTimer)
}

function startHold(direction: 1 | -1) {
  if (disabled.value || props.readonly) return
  // A second press before the repeat kicks in must not orphan the pending timer,
  // otherwise it fires after unmount when no window exists.
  stopHold()
  stepBy(direction)
  holdTimer = window.setTimeout(() => {
    repeatTimer = window.setInterval(() => stepBy(direction), 80)
  }, 360)
}

function onBlur(event: FocusEvent) {
  editing.value = false
  commit(text.value)
  emit('blur', event)
  notify('blur')
}

onBeforeUnmount(stopHold)

const atMin = computed(() => props.min !== undefined && typeof props.modelValue === 'number' && props.modelValue <= props.min)
const atMax = computed(() => props.max !== undefined && typeof props.modelValue === 'number' && props.modelValue >= props.max)
</script>

<template>
  <div :class="classes">
    <button
      v-if="controls"
      :class="ns.e('step')"
      type="button"
      aria-label="减少"
      :disabled="disabled || readonly || atMin"
      @mousedown.prevent="startHold(-1)"
      @mouseup="stopHold"
      @mouseleave="stopHold"
    >
      <xf-icon name="minus" :size="14" />
    </button>
    <input
      :id="id"
      ref="inputRef"
      :class="ns.e('inner')"
      :name="name"
      inputmode="decimal"
      :value="text"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      @focus="editing = true; emit('focus', $event)"
      @input="text = ($event.target as HTMLInputElement).value"
      @blur="onBlur"
      @keydown.up.prevent="stepBy(1)"
      @keydown.down.prevent="stepBy(-1)"
    />
    <button
      v-if="controls"
      :class="ns.e('step')"
      type="button"
      aria-label="增加"
      :disabled="disabled || readonly || atMax"
      @mousedown.prevent="startHold(1)"
      @mouseup="stopHold"
      @mouseleave="stopHold"
    >
      <xf-icon name="plus" :size="14" />
    </button>
  </div>
</template>
