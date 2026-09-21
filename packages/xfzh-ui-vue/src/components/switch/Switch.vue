<script setup lang="ts">
import { computed } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfSwitchProps } from './switch'

defineOptions({ name: 'XfSwitch' })

const props = withDefaults(defineProps<XfSwitchProps>(), {
  modelValue: false,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  change: [value: boolean]
}>()

const ns = useNamespace('switch')
const config = useConfig()
const size = computed(() => props.size ?? config.value.size)
const blocked = computed(() => props.disabled || props.loading)

const classes = computed(() => [
  ns.b(),
  ns.m(size.value),
  ns.is('checked', props.modelValue),
  ns.is('disabled', blocked.value),
  ns.is('loading', props.loading),
])

const trackStyle = computed(() => {
  const color = props.modelValue ? props.activeColor : props.inactiveColor
  return color ? { backgroundColor: color } : undefined
})

const iconSize = computed(() => {
  if (size.value === 'sm') return 10
  if (size.value === 'lg') return 14
  return 12
})

function toggle() {
  if (blocked.value) return
  const next = !props.modelValue
  emit('update:modelValue', next)
  emit('change', next)
}
</script>

<template>
  <button
    :class="classes"
    type="button"
    role="switch"
    :aria-checked="modelValue"
    :aria-disabled="blocked || undefined"
    :disabled="blocked"
    :style="trackStyle"
    @click="toggle"
  >
    <span :class="ns.e('thumb')">
      <xf-icon v-if="loading" name="loading" spin :size="iconSize" />
    </span>
  </button>
</template>
