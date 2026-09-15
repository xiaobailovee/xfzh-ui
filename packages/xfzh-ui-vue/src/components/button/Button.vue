<script setup lang="ts">
import { computed } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import XIcon from '../icon/Icon.vue'
import type { XButtonProps } from './button'

defineOptions({ name: 'XButton' })

const props = withDefaults(defineProps<XButtonProps>(), {
  type: 'default',
  nativeType: 'button',
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const ns = useNamespace('button')
const config = useConfig()
const size = computed(() => props.size ?? config.value.size)

const classes = computed(() => [
  ns.b(),
  ns.m(props.type),
  ns.m(size.value),
  ns.is('plain', props.plain),
  ns.is('text', props.text),
  ns.is('dashed', props.dashed),
  ns.is('disabled', props.disabled || props.loading),
  ns.is('loading', props.loading),
  ns.is('block', props.block),
  ns.is('round', props.round),
  ns.is('circle', props.circle),
])

function onClick(event: MouseEvent) {
  if (props.disabled || props.loading) {
    event.preventDefault()
    event.stopPropagation()
    return
  }
  emit('click', event)
}
</script>

<template>
  <button
    :class="classes"
    :type="nativeType"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    :aria-disabled="disabled || loading || undefined"
    @click="onClick"
  >
    <x-icon v-if="loading" class="x-button__icon" name="loading" spin />
    <x-icon v-else-if="icon" class="x-button__icon" :name="icon" />
    <span v-if="$slots.default" class="x-button__text">
      <slot />
    </span>
  </button>
</template>
