<script setup lang="ts">
import { computed, inject } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { useFormControl } from '../form/useFormControl'
import { radioGroupKey, type XfRadioProps } from './radio'

defineOptions({ name: 'XfRadio' })

const props = defineProps<XfRadioProps>()

const emit = defineEmits<{
  'update:modelValue': [value: XfRadioProps['value']]
  change: [value: XfRadioProps['value']]
}>()

const ns = useNamespace('radio')
const group = inject(radioGroupKey, null)
const { disabled: formDisabled, size: formSize, notify } = useFormControl(props)
const disabled = computed(() => formDisabled.value || !!group?.disabled.value)
const size = computed(() => props.size ?? group?.size.value ?? formSize.value)
const optionType = computed(() => group?.optionType.value ?? 'default')
const checked = computed(() => {
  if (group && props.value !== undefined) return group.modelValue.value === props.value
  return props.modelValue === true || props.modelValue === props.value
})

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.m(optionType.value),
  ns.is('checked', checked.value),
  ns.is('disabled', disabled.value),
])

function select() {
  if (disabled.value || props.value === undefined && !group) return
  if (group && props.value !== undefined) {
    group.select(props.value)
    notify('change')
    return
  }
  emit('update:modelValue', props.value ?? true)
  emit('change', props.value ?? true)
  notify('change')
}
</script>

<template>
  <label :class="classes">
    <input
      :class="ns.e('native')"
      type="radio"
      :name="name ?? group?.name.value"
      :checked="checked"
      :disabled="disabled"
      @change="select"
    />
    <span :class="ns.e('dot')" aria-hidden="true" />
    <span v-if="label || $slots.default" :class="ns.e('label')">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
