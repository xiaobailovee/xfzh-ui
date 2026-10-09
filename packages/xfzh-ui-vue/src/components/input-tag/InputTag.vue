<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useFormControl } from '../form/useFormControl'
import XfTag from '../tag/Tag.vue'
import { concatTags, splitByDelimiter, type XfInputTagProps } from './input-tag'

defineOptions({ name: 'XfInputTag' })

const props = withDefaults(defineProps<XfInputTagProps>(), {
  modelValue: () => [],
  placeholder: '',
  allowRepeat: false,
  tagType: 'primary',
  collapseTags: false,
  collapseCount: 1,
})

const emit = defineEmits<{
  'update:modelValue': [value: string[]]
  change: [value: string[]]
  add: [value: string]
  remove: [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const ns = useNamespace('input-tag')
const { disabled, size, notify } = useFormControl(props)
const draft = ref('')
const focused = ref(false)
const inputRef = ref<HTMLInputElement | null>(null)

const tags = computed(() => props.modelValue ?? [])
const remaining = computed(() => (props.max == null ? Infinity : Math.max(0, props.max - tags.value.length)))
const visible = computed(() => {
  if (!props.collapseTags || tags.value.length <= props.collapseCount) return tags.value
  return tags.value.slice(0, Math.max(1, props.collapseCount))
})
const hidden = computed(() => Math.max(0, tags.value.length - visible.value.length))

function commit(next: string[]) {
  emit('update:modelValue', next)
  emit('change', next)
  notify('change')
}

function addMany(raw: string) {
  if (disabled.value || props.readonly || remaining.value <= 0) return
  const pieces = splitByDelimiter(raw, props.delimiter)
  const before = new Set(tags.value)
  const next = concatTags(tags.value, pieces, { max: props.max, allowRepeat: props.allowRepeat })
  next.filter((item) => !before.has(item)).forEach((item) => emit('add', item))
  if (next.join('\0') !== tags.value.join('\0')) commit(next)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' || event.key === props.delimiter) {
    event.preventDefault()
    if (draft.value) {
      addMany(draft.value)
      draft.value = ''
    }
    return
  }
  if (event.key === 'Backspace' && !draft.value && tags.value.length) {
    const last = tags.value[tags.value.length - 1]
    remove(last)
  }
}

function onPaste(event: ClipboardEvent) {
  const text = event.clipboardData?.getData('text') ?? ''
  if (!props.delimiter || !text.includes(typeof props.delimiter === 'string' ? props.delimiter : ',')) return
  event.preventDefault()
  addMany(text)
  draft.value = ''
}

function remove(value: string) {
  if (disabled.value || props.readonly) return
  commit(tags.value.filter((item) => item !== value))
  emit('remove', value)
}

function onFocus(event: FocusEvent) {
  focused.value = true
  emit('focus', event)
}

function onBlur(event: FocusEvent) {
  focused.value = false
  if (draft.value) {
    addMany(draft.value)
    draft.value = ''
  }
  emit('blur', event)
  notify('blur')
}

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('disabled', disabled.value),
  ns.is('focus', focused.value),
])
</script>

<template>
  <div :class="classes" @click="inputRef?.focus()">
    <xf-tag
      v-for="item in visible"
      :key="item"
      :type="tagType"
      :size="size === 'lg' ? 'md' : 'sm'"
      :closable="!disabled && !readonly"
      @close="remove(item)"
    >
      {{ item }}
    </xf-tag>
    <xf-tag v-if="hidden" :type="tagType" :size="size === 'lg' ? 'md' : 'sm'" plain>+{{ hidden }}</xf-tag>
    <input
      ref="inputRef"
      v-model="draft"
      :class="ns.e('input')"
      :placeholder="tags.length ? '' : placeholder"
      :disabled="disabled || remaining <= 0"
      :readonly="readonly"
      @keydown="onKeydown"
      @paste="onPaste"
      @focus="onFocus"
      @blur="onBlur"
    />
  </div>
</template>
