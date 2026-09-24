<script setup lang="ts">
import { computed, inject } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import { useFormControl } from '../form/useFormControl'
import { checkboxGroupKey, type XfCheckboxProps } from './checkbox'

defineOptions({ name: 'XfCheckbox' })

const props = withDefaults(defineProps<XfCheckboxProps>(), {
  modelValue: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

const ns = useNamespace('checkbox')
const group = inject(checkboxGroupKey, null)
const { disabled: formDisabled, size: formSize, notify } = useFormControl(props)

const disabled = computed(() => formDisabled.value || !!group?.disabled.value)
const size = computed(() => props.size ?? group?.size.value ?? formSize.value)
const optionType = computed(() => group?.optionType.value ?? 'default')
const checked = computed(() => (group && props.value !== undefined ? group.has(props.value) : props.modelValue))

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.m(optionType.value),
  ns.is('checked', checked.value),
  ns.is('disabled', disabled.value),
  ns.is('indeterminate', props.indeterminate && !checked.value),
])

function toggle() {
  if (disabled.value) return
  if (group && props.value !== undefined) {
    group.toggle(props.value)
    notify('change')
    return
  }
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
  notify('change')
}
</script>

<template>
  <label :class="classes">
    <input
      :class="ns.e('native')"
      type="checkbox"
      :name="name ?? group?.name.value"
      :checked="checked"
      :disabled="disabled"
      :aria-checked="indeterminate && !checked ? 'mixed' : checked"
      @change="toggle"
    />
    <span :class="ns.e('box')" aria-hidden="true">
      <xf-icon v-if="indeterminate && !checked" name="minus" :size="12" />
      <xf-icon v-else-if="checked" name="check" :size="12" />
    </span>
    <span v-if="label || $slots.default" :class="ns.e('label')">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>
