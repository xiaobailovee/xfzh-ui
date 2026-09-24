<script setup lang="ts">
import { computed, provide } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useFormControl } from '../form/useFormControl'
import XfCheckbox from './Checkbox.vue'
import { checkboxGroupKey, type XfCheckboxGroupProps, type XfOptionValue } from './checkbox'

defineOptions({ name: 'XfCheckboxGroup' })

const props = withDefaults(defineProps<XfCheckboxGroupProps>(), {
  modelValue: () => [],
  options: () => [],
  direction: 'horizontal',
  optionType: 'default',
})

const emit = defineEmits<{
  'update:modelValue': [value: XfOptionValue[]]
  change: [value: XfOptionValue[]]
}>()

const ns = useNamespace('checkbox-group')
const { disabled, size, notify } = useFormControl(props)

function has(value: XfOptionValue) {
  return props.modelValue.includes(value)
}

function toggle(value: XfOptionValue) {
  const next = has(value) ? props.modelValue.filter((item) => item !== value) : [...props.modelValue, value]
  emit('update:modelValue', next)
  emit('change', next)
  notify('change')
}

provide(checkboxGroupKey, {
  name: computed(() => props.name),
  disabled,
  size: computed(() => props.size),
  optionType: computed(() => props.optionType),
  has,
  toggle,
})

const classes = computed(() => [
  ns.b(),
  ns.m(props.direction),
  ns.m(props.optionType),
  ns.is('disabled', disabled.value),
])
</script>

<template>
  <div :class="classes" role="group">
    <template v-if="options.length">
      <xf-checkbox v-for="option in options" :key="String(option.value)" :value="option.value" :disabled="option.disabled">
        {{ option.label }}
      </xf-checkbox>
    </template>
    <slot v-else />
  </div>
</template>
