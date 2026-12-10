<script setup lang="ts">
import { computed, ref } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { usePopper } from '../../composables/usePopper'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import type { XfAutoCompleteOption, XfAutoCompleteProps } from './auto-complete'

defineOptions({ name: 'XfAutoComplete' })

const props = withDefaults(defineProps<XfAutoCompleteProps>(), {
  modelValue: '',
  options: () => [],
  placeholder: '请输入',
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  change: [value: string]
  select: [option: XfAutoCompleteOption]
  search: [query: string]
  clear: []
}>()

const ns = useNamespace('auto-complete')
const popper = usePopper()
const { disabled, size, status, notify } = useFormControl(props)
const active = ref(0)

const normalized = computed<XfAutoCompleteOption[]>(() =>
  props.options.map((option) => (typeof option === 'string' ? { value: option, label: option } : { ...option, label: option.label ?? option.value })),
)

const filtered = computed(() => {
  const query = props.modelValue.trim().toLowerCase()
  return normalized.value.filter((option) => {
    if (!query) return true
    if (props.filterOption) return props.filterOption(props.modelValue, option)
    return (option.label ?? option.value).toLowerCase().includes(query)
  })
})

function commit(value: string) {
  emit('update:modelValue', value)
  emit('search', value)
  notify('change')
  if (!popper.visible.value) void popper.open()
}

function pick(option: XfAutoCompleteOption) {
  if (option.disabled) return
  emit('update:modelValue', option.value)
  emit('change', option.value)
  emit('select', option)
  notify('change')
  popper.close()
}

function clear() {
  emit('update:modelValue', '')
  emit('change', '')
  emit('clear')
  notify('change')
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') popper.close()
  if (!filtered.value.length) return
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    if (!popper.visible.value) void popper.open()
    const max = filtered.value.length
    active.value = event.key === 'ArrowDown' ? (active.value + 1) % max : (active.value - 1 + max) % max
  }
  if (event.key === 'Enter' && popper.visible.value) {
    event.preventDefault()
    const option = filtered.value[active.value]
    if (option) pick(option)
  }
}

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('disabled', disabled.value),
  ns.is('error', status.value === 'error'),
  ns.is('success', status.value === 'success'),
])
</script>

<template>
  <div :class="classes">
    <div :ref="(el) => (popper.triggerRef.value = el as HTMLElement)" :class="ns.e('control')">
      <input
        :class="ns.e('inner')"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        @input="commit(($event.target as HTMLInputElement).value)"
        @focus="popper.open()"
        @blur="notify('blur')"
        @keydown="onKeydown"
      />
      <button v-if="clearable && modelValue && !disabled" :class="ns.e('clear')" type="button" aria-label="清空" @mousedown.prevent @click="clear">
        <xf-icon name="close" :size="14" />
      </button>
    </div>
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
            <slot name="option" :option="option">{{ option.label }}</slot>
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
