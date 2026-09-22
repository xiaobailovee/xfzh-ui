<script setup lang="ts">
import { computed, inject } from 'vue'
import { useBreakpoint } from '../../composables/useBreakpoint'
import { useNamespace } from '../../composables/useNamespace'
import {
  gridContextKey,
  parseFlex,
  resolveColSize,
  type XfColProps,
} from './grid'

defineOptions({ name: 'XfCol' })

const props = withDefaults(defineProps<XfColProps>(), {
  span: 24,
  offset: 0,
  push: 0,
  pull: 0,
  tag: 'div',
})

const ns = useNamespace('col')
const breakpoint = useBreakpoint()
const grid = inject(gridContextKey, null)
const columns = computed(() => grid?.columns.value ?? 24)
const size = computed(() => resolveColSize(props, breakpoint.value))

const hidden = computed(() => size.value.flex == null && (size.value.span ?? 24) <= 0)

const classes = computed(() => [
  ns.b(),
  ns.is('hidden', hidden.value),
  ns.is('flex', size.value.flex != null),
  ns.is('shifted', Boolean(size.value.push || size.value.pull)),
])

const style = computed(() => {
  const next: Record<string, string> = {
    '--xf-row-columns': String(columns.value),
    '--xf-col-span': String(size.value.span ?? 24),
    '--xf-col-offset': String(size.value.offset ?? 0),
    '--xf-col-push': String(size.value.push ?? 0),
    '--xf-col-pull': String(size.value.pull ?? 0),
  }
  if (size.value.order != null) next['--xf-col-order'] = String(size.value.order)
  if (size.value.flex != null) next['--xf-col-flex'] = parseFlex(size.value.flex)
  return next
})
</script>

<template>
  <component :is="tag" :class="classes" :style="style">
    <slot />
  </component>
</template>
