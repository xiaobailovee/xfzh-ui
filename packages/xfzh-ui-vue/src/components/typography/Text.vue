<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import type { XfButtonType } from '../button/button'

defineOptions({ name: 'XfText' })

const props = withDefaults(
  defineProps<{
    type?: XfButtonType
    size?: 's' | 'm' | 'l'
    strong?: boolean
    code?: boolean
    mark?: boolean
    underline?: boolean
    deleted?: boolean
    ellipsis?: boolean
  }>(),
  { size: 'm' },
)

const ns = useNamespace('text')

const classes = computed(() => [
  ns.b(),
  ns.m(props.size),
  props.type && props.type !== 'default' ? ns.m(props.type) : '',
  ns.is('strong', props.strong),
  ns.is('ellipsis', props.ellipsis),
])
</script>

<template>
  <span :class="classes">
    <mark v-if="mark"><slot /></mark>
    <code v-else-if="code"><slot /></code>
    <u v-else-if="underline"><slot /></u>
    <del v-else-if="deleted"><slot /></del>
    <slot v-else />
  </span>
</template>
