<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import type { XfInputProps } from './input'

defineOptions({ name: 'XfInput' })

const props = withDefaults(defineProps<XfInputProps>(), {
  modelValue: '',
  type: 'text',
  placeholder: '请输入',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  input: [value: string]
  change: [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
  clear: []
}>()

const ns = useNamespace('input')
const { disabled, size, status, notify } = useFormControl(props)
const inputRef = ref<HTMLInputElement | null>(null)
const focused = ref(false)
const passwordOn = ref(false)

const text = computed(() => (props.modelValue === undefined || props.modelValue === null ? '' : String(props.modelValue)))
const nativeType = computed(() => (props.type === 'password' && !passwordOn.value ? 'password' : 'text'))
const showClear = computed(() => props.clearable && !disabled.value && !props.readonly && text.value.length > 0)

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('disabled', disabled.value),
  ns.is('focus', focused.value),
  ns.is('error', status.value === 'error'),
  ns.is('success', status.value === 'success'),
])

function emitValue(value: string) {
  emit('update:modelValue', value)
  emit('input', value)
  notify('change')
}

function onInput(event: Event) {
  emitValue((event.target as HTMLInputElement).value)
}

function onChange(event: Event) {
  const value = (event.target as HTMLInputElement).value
  emit('change', value)
}

function onFocus(event: FocusEvent) {
  focused.value = true
  emit('focus', event)
}

function onBlur(event: FocusEvent) {
  focused.value = false
  emit('blur', event)
  notify('blur')
}

function clear() {
  emitValue('')
  emit('change', '')
  emit('clear')
  inputRef.value?.focus()
}

function focus() {
  inputRef.value?.focus()
}

defineExpose({ focus })
</script>

<template>
  <div :class="classes">
    <div v-if="$slots.prepend" :class="ns.e('addon')">
      <slot name="prepend" />
    </div>
    <div :class="ns.e('control')">
      <span v-if="prefixIcon || $slots.prefix" :class="ns.e('affix')">
        <xf-icon v-if="prefixIcon" :name="prefixIcon" :size="16" />
        <slot name="prefix" />
      </span>
      <input
        :id="id"
        ref="inputRef"
        :class="ns.e('inner')"
        :type="nativeType"
        :name="name"
        :value="text"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :maxlength="maxlength"
        :autocomplete="autocomplete"
        @input="onInput"
        @change="onChange"
        @focus="onFocus"
        @blur="onBlur"
      />
      <button
        v-if="showClear"
        :class="ns.e('action')"
        type="button"
        aria-label="清空"
        @mousedown.prevent
        @click="clear"
      >
        <xf-icon name="close" :size="14" />
      </button>
      <button
        v-if="type === 'password'"
        :class="ns.e('action')"
        type="button"
        :aria-label="passwordOn ? '隐藏密码' : '显示密码'"
        @click="passwordOn = !passwordOn"
      >
        <xf-icon :name="passwordOn ? 'eye-off' : 'eye'" :size="16" />
      </button>
      <span v-if="suffixIcon || $slots.suffix || showWordLimit" :class="ns.e('affix')">
        <xf-icon v-if="suffixIcon" :name="suffixIcon" :size="16" />
        <slot name="suffix" />
        <span v-if="showWordLimit && maxlength" :class="ns.e('count')">{{ text.length }}/{{ maxlength }}</span>
      </span>
    </div>
    <div v-if="$slots.append" :class="ns.e('addon')">
      <slot name="append" />
    </div>
  </div>
</template>
