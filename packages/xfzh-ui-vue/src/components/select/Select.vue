<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { usePopper } from '../../composables/usePopper'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import type { XfSelectOption, XfSelectProps } from './select'

defineOptions({ name: 'XfSelect' })

const props = withDefaults(defineProps<XfSelectProps>(), {
  modelValue: undefined,
  options: () => [],
  placeholder: '请选择',
})

const emit = defineEmits<{
  'update:modelValue': [value: XfSelectProps['modelValue']]
  change: [value: XfSelectProps['modelValue']]
  clear: []
  search: [query: string]
}>()

const ns = useNamespace('select')
const popper = usePopper()
const { disabled, size, status, notify } = useFormControl(props)
const query = ref('')
const active = ref(0)

const selectedList = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : []))
const single = computed(() => props.options.find((option) => option.value === props.modelValue))

const filtered = computed(() => {
  const keyword = query.value.trim().toLowerCase()
  if (!props.filterable || !keyword) return props.options
  return props.options.filter((option) =>
    props.filterOption ? props.filterOption(query.value, option) : option.label.toLowerCase().includes(keyword),
  )
})

const tags = computed(() => {
  const picked = props.options.filter((option) => selectedList.value.includes(option.value))
  if (!props.maxTagCount || picked.length <= props.maxTagCount) return { shown: picked, rest: 0 }
  return { shown: picked.slice(0, props.maxTagCount), rest: picked.length - props.maxTagCount }
})

const showClear = computed(() => {
  if (!props.clearable || disabled.value) return false
  if (props.multiple) return selectedList.value.length > 0
  return props.modelValue !== undefined && props.modelValue !== null && props.modelValue !== ''
})

watch(filtered, () => {
  active.value = 0
})

function isSelected(option: XfSelectOption) {
  return props.multiple ? selectedList.value.includes(option.value) : option.value === props.modelValue
}

function commit(value: XfSelectProps['modelValue']) {
  emit('update:modelValue', value)
  emit('change', value)
  notify('change')
}

function pick(option: XfSelectOption) {
  if (option.disabled || disabled.value) return
  if (props.multiple) {
    const next = isSelected(option)
      ? selectedList.value.filter((item) => item !== option.value)
      : [...selectedList.value, option.value]
    commit(next)
    query.value = ''
    return
  }
  commit(option.value)
  query.value = ''
  popper.close()
}

function clear(event: Event) {
  event.stopPropagation()
  commit(props.multiple ? [] : undefined)
  emit('clear')
  query.value = ''
}

function remove(value: string | number, event: Event) {
  event.stopPropagation()
  commit(selectedList.value.filter((item) => item !== value))
}

async function onTrigger() {
  if (disabled.value) return
  await (popper.visible.value ? Promise.resolve(popper.close()) : popper.open())
}

function onKeydown(event: KeyboardEvent) {
  if (disabled.value) return
  if (event.key === 'Escape') {
    popper.close()
    return
  }
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    if (!popper.visible.value) {
      void popper.open()
      return
    }
    const max = filtered.value.length
    if (!max) return
    active.value = event.key === 'ArrowDown' ? (active.value + 1) % max : (active.value - 1 + max) % max
  }
  if (event.key === 'Enter' && popper.visible.value) {
    event.preventDefault()
    const option = filtered.value[active.value]
    if (option) pick(option)
  }
}

function onSearch(event: Event) {
  query.value = (event.target as HTMLInputElement).value
  emit('search', query.value)
  if (!popper.visible.value) void popper.open()
}

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('disabled', disabled.value),
  ns.is('open', popper.visible.value),
  ns.is('error', status.value === 'error'),
  ns.is('success', status.value === 'success'),
  ns.is('multiple', props.multiple),
])
</script>

<template>
  <div :class="classes">
    <div
      :ref="(el) => (popper.triggerRef.value = el as HTMLElement)"
      :class="ns.e('trigger')"
      role="combobox"
      tabindex="0"
      :aria-disabled="disabled || undefined"
      aria-haspopup="listbox"
      :aria-expanded="popper.visible.value"
      @click="onTrigger"
      @keydown="onKeydown"
      @blur="notify('blur')"
    >
      <span v-if="multiple" :class="ns.e('tags')">
        <span v-for="option in tags.shown" :key="option.value" :class="ns.e('tag')">
          {{ option.label }}
          <xf-icon name="close" :size="12" @click="remove(option.value, $event)" />
        </span>
        <span v-if="tags.rest" :class="ns.e('tag')">+{{ tags.rest }}</span>
        <input
          v-if="filterable"
          :class="ns.e('search')"
          :value="query"
          :placeholder="selectedList.length ? '' : placeholder"
          @input="onSearch"
          @click.stop
        />
        <span v-else-if="!selectedList.length" :class="ns.e('placeholder')">{{ placeholder }}</span>
      </span>
      <template v-else>
        <input
          v-if="filterable"
          :class="ns.e('search')"
          :value="popper.visible.value ? query : single?.label ?? ''"
          :placeholder="placeholder"
          @input="onSearch"
          @click.stop="popper.open()"
        />
        <span v-else :class="single ? ns.e('value') : ns.e('placeholder')">{{ single?.label ?? placeholder }}</span>
      </template>
      <xf-icon v-if="showClear" name="close" :size="14" :class="ns.e('clear')" @click="clear" />
      <xf-icon name="chevron-down" :size="16" :class="ns.e('arrow')" />
    </div>
    <Teleport to="body">
      <Transition name="xf-popup">
        <div
          v-if="popper.visible.value"
          :ref="(el) => (popper.popperRef.value = el as HTMLElement)"
          :class="ns.e('panel')"
          :style="popper.style.value"
          role="listbox"
        >
          <button
            v-for="(option, index) in filtered"
            :key="option.value"
            type="button"
            :class="[ns.e('option'), ns.is('selected', isSelected(option)), ns.is('active', index === active), ns.is('disabled', option.disabled)]"
            :disabled="option.disabled"
            role="option"
            :aria-selected="isSelected(option)"
            @click="pick(option)"
          >
            <slot name="option" :option="option">{{ option.label }}</slot>
            <xf-icon v-if="isSelected(option)" name="check" :size="14" />
          </button>
          <div v-if="!filtered.length" :class="ns.e('empty')">无匹配结果</div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
