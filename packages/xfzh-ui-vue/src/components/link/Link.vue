<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'
import type { XfButtonType } from '../button/button'

defineOptions({ name: 'XfLink' })

const props = withDefaults(
  defineProps<{
    href?: string
    target?: string
    type?: XfButtonType
    underline?: boolean | 'hover'
    disabled?: boolean
    icon?: string
  }>(),
  {
    type: 'default',
    underline: 'hover',
  },
)

const ns = useNamespace('link')

const classes = computed(() => [
  ns.b(),
  ns.m(props.type),
  ns.is('disabled', props.disabled),
  ns.is('underline', props.underline === true),
  ns.is('underline-hover', props.underline === 'hover'),
])
</script>

<template>
  <a
    :class="classes"
    :href="disabled ? undefined : href"
    :target="target"
    :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
    :aria-disabled="disabled || undefined"
    @click="disabled ? $event.preventDefault() : undefined"
  >
    <XfIcon v-if="icon" :name="icon" :size="14" />
    <span><slot /></span>
  </a>
</template>
