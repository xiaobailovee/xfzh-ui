<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import XIcon from '../icon/Icon.vue'
import type { XButtonType } from '../button/button'

defineOptions({ name: 'XLink' })

const props = withDefaults(
  defineProps<{
    href?: string
    target?: string
    type?: XButtonType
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
    <XIcon v-if="icon" :name="icon" :size="14" />
    <span><slot /></span>
  </a>
</template>
