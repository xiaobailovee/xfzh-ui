<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useFormControl } from '../form/useFormControl'
import type { XfTextareaProps } from './textarea'

defineOptions({ name: 'XfTextarea' })

const props = withDefaults(defineProps<XfTextareaProps>(), {
  modelValue: '',
  placeholder: '请输入',
  rows: 3,
  resize: 'vertical',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  input: [value: string]
  change: [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const ns = useNamespace('textarea')
const { disabled, status, notify } = useFormControl(props)
const areaRef = ref<HTMLTextAreaElement | null>(null)

const text = computed(() => props.modelValue ?? '')
const classes = computed(() => [
  ns.b(),
  ns.is('disabled', disabled.value),
  ns.is('error', status.value === 'error'),
  ns.is('success', status.value === 'success'),
  ns.m(props.resize === 'none' ? 'fixed' : props.resize),
])

function fit() {
  const el = areaRef.value
  const autosize = props.autosize
  if (!el || !autosize) return
  const style = getComputedStyle(el)
  const line = Number.parseFloat(style.lineHeight) || 22
  const pad = Number.parseFloat(style.paddingTop) + Number.parseFloat(style.paddingBottom)
  const minRows = autosize === true ? props.rows : autosize.minRows ?? props.rows
  const maxRows = autosize === true ? Number.POSITIVE_INFINITY : autosize.maxRows ?? Number.POSITIVE_INFINITY
  el.style.height = 'auto'
  const next = Math.min(maxRows * line + pad, Math.max(minRows * line + pad, el.scrollHeight))
  el.style.height = `${next}px`
}

function onInput(event: Event) {
  const value = (event.target as HTMLTextAreaElement).value
  emit('update:modelValue', value)
  emit('input', value)
  notify('change')
  void nextTick(fit)
}

onMounted(fit)
watch(() => props.modelValue, () => void nextTick(fit))

defineExpose({ focus: () => areaRef.value?.focus() })
</script>

<template>
  <div :class="classes">
    <textarea
      :id="id"
      ref="areaRef"
      :class="ns.e('inner')"
      :name="name"
      :value="text"
      :rows="rows"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :maxlength="maxlength"
      @input="onInput"
      @change="emit('change', ($event.target as HTMLTextAreaElement).value)"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event); notify('blur')"
    />
    <span v-if="showWordLimit && maxlength" :class="ns.e('count')">{{ text.length }}/{{ maxlength }}</span>
  </div>
</template>
