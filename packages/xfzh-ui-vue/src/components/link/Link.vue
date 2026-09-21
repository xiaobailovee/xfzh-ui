<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfLinkProps } from './link'

defineOptions({ name: 'XfLink' })

const props = withDefaults(defineProps<XfLinkProps>(), {
  type: 'default',
  underline: 'hover',
})

const ns = useNamespace('link')

const classes = computed(() => [
  ns.b(),
  ns.m(props.type),
  props.size ? ns.m(props.size) : '',
  ns.is('disabled', props.disabled),
  ns.is('underline', props.underline === true),
  ns.is('underline-hover', props.underline === 'hover'),
])

const style = computed(() => {
  const next: Record<string, string> = {}
  if (props.color) next['--xf-link-color'] = props.color
  if (props.hoverColor) next['--xf-link-hover-color'] = props.hoverColor
  return next
})

const iconSize = computed(() => {
  if (props.size === 'sm') return 12
  if (props.size === 'lg') return 16
  return 14
})
</script>

<template>
  <a
    :class="classes"
    :style="style"
    :href="disabled ? undefined : href"
    :target="target"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
    :aria-disabled="disabled || undefined"
    @click="disabled ? $event.preventDefault() : undefined"
  >
    <XfIcon v-if="icon" :name="icon" :size="iconSize" />
    <span><slot /></span>
  </a>
</template>
