<script setup lang="ts">
import { computed, ref, type ComponentPublicInstance } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { usePopper } from '../../composables/usePopper'
import { useFormControl } from '../form/useFormControl'
import type { XfMentionOption, XfMentionsProps } from './mentions'

defineOptions({ name: 'XfMentions' })

const props = withDefaults(defineProps<XfMentionsProps>(), {
  modelValue: '',
  options: () => [],
  prefix: '@',
  split: ' ',
  rows: 3,
  placeholder: '输入 @ 提及',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
  select: [option: XfMentionOption, prefix: string]
  search: [query: string, prefix: string]
}>()

const ns = useNamespace('mentions')
const popper = usePopper()
const { disabled, status, notify } = useFormControl(props)
const areaRef = ref<HTMLTextAreaElement | null>(null)
const caret = ref(0)
const active = ref(0)

const prefixes = computed(() => (Array.isArray(props.prefix) ? props.prefix : [props.prefix]))

const hit = computed(() => {
  const slice = props.modelValue.slice(0, caret.value)
  let found: { start: number; query: string; prefix: string } | null = null
  for (const prefix of prefixes.value) {
    const index = slice.lastIndexOf(prefix)
    if (index < 0) continue
    const query = slice.slice(index + prefix.length)
    if (/\s/.test(query)) continue
    if (!found || index >= found.start) found = { start: index, query, prefix }
  }
  return found
})

const filtered = computed(() => {
  if (!hit.value || !popper.visible.value) return []
  const query = hit.value.query.toLowerCase()
  return props.options.filter((option) => {
    if (props.filterOption) return props.filterOption(hit.value!.query, option)
    const label = option.label ?? option.value
    return !query || label.toLowerCase().includes(query) || option.value.toLowerCase().includes(query)
  })
})

function sync(value: string, nextCaret: number) {
  caret.value = nextCaret
  emit('update:modelValue', value)
  notify('change')
  if (hit.value) {
    emit('search', hit.value.query, hit.value.prefix)
    void popper.open()
  } else popper.close()
}

function onInput(event: Event) {
  const el = event.target as HTMLTextAreaElement
  sync(el.value, el.selectionStart ?? el.value.length)
}

function pick(option: XfMentionOption) {
  if (!hit.value || option.disabled) return
  const end = caret.value
  const tail = props.modelValue.slice(end)
  // Only add the separator when the text behind the caret does not already space the
  // mention off from what follows — "@张三 请看" must not become "@张三  请看".
  const joiner = /^\s/.test(tail) ? '' : props.split
  const next = `${props.modelValue.slice(0, hit.value.start)}${hit.value.prefix}${option.value}${joiner}${tail}`
  const nextCaret = hit.value.start + hit.value.prefix.length + option.value.length + joiner.length
  emit('update:modelValue', next)
  emit('change', next)
  emit('select', option, hit.value.prefix)
  notify('change')
  popper.close()
  requestAnimationFrame(() => {
    areaRef.value?.focus()
    areaRef.value?.setSelectionRange(nextCaret, nextCaret)
    caret.value = nextCaret
  })
}

function bindArea(el: Element | ComponentPublicInstance | null) {
  const node = el instanceof Element ? el : el?.$el instanceof Element ? el.$el : null
  areaRef.value = node as HTMLTextAreaElement | null
  popper.triggerRef.value = node as HTMLElement | null
}

function onFocus() {
  if (hit.value) void popper.open()
}

function onKeydown(event: KeyboardEvent) {
  if (!popper.visible.value || !filtered.value.length) return
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    const max = filtered.value.length
    active.value = event.key === 'ArrowDown' ? (active.value + 1) % max : (active.value - 1 + max) % max
  }
  if (event.key === 'Enter') {
    event.preventDefault()
    const option = filtered.value[active.value]
    if (option) pick(option)
  }
  if (event.key === 'Escape') popper.close()
}

const classes = computed(() => [
  ns.b(),
  ns.is('disabled', disabled.value),
  ns.is('error', status.value === 'error'),
  ns.is('success', status.value === 'success'),
])
</script>

<template>
  <div :class="classes">
    <textarea
      :ref="bindArea"
      :class="ns.e('inner')"
      :value="modelValue"
      :rows="rows"
      :placeholder="placeholder"
      :disabled="disabled"
      @input="onInput"
      @keyup="caret = ($event.target as HTMLTextAreaElement).selectionStart ?? caret"
      @click="caret = ($event.target as HTMLTextAreaElement).selectionStart ?? caret; hit ? popper.open() : popper.close()"
      @keydown="onKeydown"
      @focus="onFocus"
      @blur="notify('blur')"
    />
    <Teleport to="body">
      <Transition name="xf-popup">
        <div
          v-if="popper.visible.value && filtered.length"
          :ref="(el) => (popper.popperRef.value = el as HTMLElement)"
          :class="ns.e('panel')"
          :style="popper.style.value"
          role="listbox"
        >
          <button
            v-for="(option, index) in filtered"
            :key="option.value"
            type="button"
            :class="[ns.e('option'), ns.is('active', index === active)]"
            :disabled="option.disabled"
            @mousedown.prevent
            @click="pick(option)"
          >
            <slot name="option" :option="option">{{ option.label ?? option.value }}</slot>
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
