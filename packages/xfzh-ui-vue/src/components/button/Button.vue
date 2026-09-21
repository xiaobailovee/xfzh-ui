<script setup lang="ts">
import { computed } from 'vue'
import { useConfig } from '../../composables/useConfig'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfButtonProps } from './button'

defineOptions({ name: 'XfButton' })

const props = withDefaults(defineProps<XfButtonProps>(), {
  type: 'default',
  nativeType: 'button',
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const ns = useNamespace('button')
const config = useConfig()
const size = computed(() => props.size ?? config.value.size)

const iconOnly = computed(() => Boolean(props.circle && (props.icon || props.loading)))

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
    <xf-icon v-if="loading" class="xf-button__icon" name="loading" spin />
    <xf-icon v-else-if="icon" class="xf-button__icon" :name="icon" />
    <span v-if="$slots.default" :class="[ns.e('text'), ns.is('hidden', iconOnly)]">
      <slot />
    </span>
  </button>
</template>
