<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useFormControl } from '../form/useFormControl'
import { normalizeOtp, splitOtp, type XfOtpInputProps } from './otp-input'

defineOptions({ name: 'XfOtpInput' })

const props = withDefaults(defineProps<XfOtpInputProps>(), {
  modelValue: '',
  length: 6,
  mask: false,
  gap: 8,
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  input: [value: string]
  change: [value: string]
  finish: [value: string]
  focus: [index: number]
  blur: [index: number]
}>()

const ns = useNamespace('otp-input')
const { disabled, size, notify } = useFormControl(props)
const focusIndex = ref(-1)
const cells = ref<HTMLInputElement[]>([])

const length = computed(() => Math.max(1, Math.min(12, Math.trunc(props.length) || 6)))
const text = computed(() => normalizeOtp(props.modelValue, length.value, props.formatter))
const digits = computed(() => splitOtp(text.value, length.value))

function setCell(el: Element | null, index: number) {
  if (el instanceof HTMLInputElement) cells.value[index] = el
}

function commit(next: string, finished = false) {
  const value = normalizeOtp(next, length.value, props.formatter)
  emit('update:modelValue', value)
  emit('input', value)
  notify('change')
  if (finished || value.length === length.value) {
    emit('change', value)
    if (value.length === length.value) emit('finish', value)
  }
}

function focusAt(index: number) {
  const next = Math.min(length.value - 1, Math.max(0, index))
  nextTick(() => cells.value[next]?.focus())
}

function onInput(index: number, event: Event) {
  const raw = (event.target as HTMLInputElement).value
  const cleaned = normalizeOtp(raw, length.value, props.formatter)
  if (!cleaned) {
    const chars = digits.value.slice()
    chars[index] = ''
    commit(chars.join(''))
    return
  }
  const chars = digits.value.slice()
  if (cleaned.length > 1) {
    cleaned.split('').forEach((char, offset) => {
      if (index + offset < length.value) chars[index + offset] = char
    })
    commit(chars.join(''))
    focusAt(index + cleaned.length)
    return
  }
  chars[index] = cleaned[cleaned.length - 1] ?? ''
  commit(chars.join(''))
  if (index < length.value - 1) focusAt(index + 1)
}

function onKeydown(index: number, event: KeyboardEvent) {
  if (event.key === 'Backspace') {
    const chars = digits.value.slice()
    if (chars[index]) {
      chars[index] = ''
      commit(chars.join(''))
    } else if (index > 0) {
      chars[index - 1] = ''
      commit(chars.join(''))
      focusAt(index - 1)
    }
    event.preventDefault()
    return
  }
  if (event.key === 'ArrowLeft') {
    focusAt(index - 1)
    event.preventDefault()
  }
  if (event.key === 'ArrowRight') {
    focusAt(index + 1)
    event.preventDefault()
  }
}

function onPaste(index: number, event: ClipboardEvent) {
  const paste = event.clipboardData?.getData('text') ?? ''
  if (!paste) return
  event.preventDefault()
  const chars = digits.value.slice()
  normalizeOtp(paste, length.value, props.formatter)
    .split('')
    .forEach((char, offset) => {
      if (index + offset < length.value) chars[index + offset] = char
    })
  commit(chars.join(''), true)
  focusAt(index + paste.length)
}

watch(
  () => props.modelValue,
  (value) => {
    const next = normalizeOtp(value, length.value, props.formatter)
    if (next !== value) emit('update:modelValue', next)
  },
)

const style = computed(() => ({ gap: `${props.gap}px` }))
const classes = computed(() => [ns.b(), ns.m(size.value), ns.is('disabled', disabled.value)])
</script>

<template>
  <div :class="classes" :style="style" role="group">
    <input
      v-for="(digit, index) in digits"
      :key="index"
      :ref="(el) => setCell(el as Element | null, index)"
      :class="[ns.e('cell'), ns.is('focus', focusIndex === index)]"
      :value="digit"
      :type="mask ? 'password' : 'text'"
      inputmode="numeric"
      autocomplete="one-time-code"
      :disabled="disabled"
      :readonly="readonly"
      maxlength="1"
      :aria-label="`第 ${index + 1} 位`"
      @input="onInput(index, $event)"
      @keydown="onKeydown(index, $event)"
      @paste="onPaste(index, $event)"
      @focus="focusIndex = index; emit('focus', index)"
      @blur="focusIndex = -1; emit('blur', index); notify('blur')"
    />
  </div>
</template>
