<script setup lang="ts">
import { computed, provide } from 'vue'
import { useBreakpoint } from '../../composables/useBreakpoint'
import { useNamespace } from '../../composables/useNamespace'
import {
  gridContextKey,
  mapAlign,
  mapJustify,
  normalizeGutter,
  resolveByBreakpoint,
  type XfGutter,
  type XfRowAlign,
  type XfRowJustify,
  type XfRowProps,
} from './grid'

defineOptions({ name: 'XfRow' })

const props = withDefaults(defineProps<XfRowProps>(), {
  gutter: 0,
  justify: 'start',
  wrap: true,
  columns: 24,
  tag: 'div',
})

const ns = useNamespace('row')
const breakpoint = useBreakpoint()

const gutterPair = computed(() =>
  normalizeGutter(resolveByBreakpoint<XfGutter>(props.gutter, breakpoint.value, 0)),
)
const justify = computed(() =>
  resolveByBreakpoint<XfRowJustify>(props.justify, breakpoint.value, 'start'),
)
const align = computed(() =>
  resolveByBreakpoint<XfRowAlign>(props.align, breakpoint.value, 'top'),
)
const columns = computed(() => Math.max(1, props.columns || 24))

provide(gridContextKey, { columns })

const classes = computed(() => [
  ns.b(),
  ns.is('nowrap', !props.wrap),
])

const style = computed(() => ({
  '--xf-row-gutter-x': `${gutterPair.value[0]}px`,
  '--xf-row-gutter-y': `${gutterPair.value[1]}px`,
  '--xf-row-columns': String(columns.value),
  justifyContent: mapJustify(justify.value),
  alignItems: mapAlign(align.value),
}))
</script>

<template>
  <component :is="tag" :class="classes" :style="style">
    <slot />
  </component>
</template>
