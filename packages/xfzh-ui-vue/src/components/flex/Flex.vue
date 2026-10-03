<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import {
  mapFlexAlign,
  mapFlexJustify,
  mapFlexWrap,
  normalizeFlexGap,
  parseItemFlex,
  resolveDirection,
  type XfFlexProps,
} from './flex'

defineOptions({ name: 'XfFlex' })

const props = withDefaults(defineProps<XfFlexProps>(), {
  wrap: false,
  inline: false,
  tag: 'div',
})

const ns = useNamespace('flex')
const direction = computed(() => resolveDirection(props))
const gap = computed(() => normalizeFlexGap(props.gap))

const classes = computed(() => [
  ns.b(),
  ns.m(direction.value),
  ns.is('inline', props.inline),
  ns.is('wrap', mapFlexWrap(props.wrap) !== 'nowrap'),
])

const style = computed(() => {
  const next: Record<string, string> = {
    '--xf-flex-gap': gap.value,
    justifyContent: mapFlexJustify(props.justify),
    flexWrap: mapFlexWrap(props.wrap),
    flexDirection: direction.value === 'vertical' ? 'column' : 'row',
  }
  const align = mapFlexAlign(props.align)
  if (align) next.alignItems = align
  const flex = parseItemFlex(props.flex)
  if (flex) next.flex = flex
  return next
})
</script>

<template>
  <component :is="tag" :class="classes" :style="style">
    <slot />
  </component>
</template>
