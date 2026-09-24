<script setup lang="ts">
import { computed, provide } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useFormControl } from '../form/useFormControl'
import XfRadio from './Radio.vue'
import { radioGroupKey, type XfRadioGroupProps } from './radio'
import type { XfOptionValue } from '../checkbox/checkbox'

defineOptions({ name: 'XfRadioGroup' })

const props = withDefaults(defineProps<XfRadioGroupProps>(), {
  options: () => [],
  direction: 'horizontal',
  optionType: 'default',
})

const emit = defineEmits<{
  'update:modelValue': [value: XfOptionValue]
  change: [value: XfOptionValue]
}>()

const ns = useNamespace('radio-group')
const { disabled, notify } = useFormControl(props)

function select(value: XfOptionValue) {
  emit('update:modelValue', value)
  emit('change', value)
  notify('change')
}

provide(radioGroupKey, {
  name: computed(() => props.name),
  disabled,
  size: computed(() => props.size),
  optionType: computed(() => props.optionType),
  modelValue: computed(() => props.modelValue),
  select,
})

const classes = computed(() => [
  ns.b(),
  ns.m(props.direction),
  ns.m(props.optionType),
  ns.is('disabled', disabled.value),
])
</script>

<template>
  <div :class="classes" role="radiogroup">
    <template v-if="options.length">
      <xf-radio v-for="option in options" :key="String(option.value)" :value="option.value" :disabled="option.disabled">
        {{ option.label }}
      </xf-radio>
    </template>
    <slot v-else />
  </div>
</template>
