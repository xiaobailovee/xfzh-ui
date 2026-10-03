<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { mapFlexAlign, parseItemFlex, type XfFlexItemProps } from './flex'

defineOptions({ name: 'XfFlexItem' })

const props = withDefaults(defineProps<XfFlexItemProps>(), {
  tag: 'div',
})

const ns = useNamespace('flex-item')

const classes = computed(() => [ns.b(), ns.is('flex', props.flex != null)])

const style = computed(() => {
  const next: Record<string, string> = {}
  const flex = parseItemFlex(props.flex)
  if (flex) next.flex = flex
  if (props.order != null) next.order = String(props.order)
  const align = mapFlexAlign(props.align)
  if (align) next.alignSelf = align
  return next
})
</script>

<template>
  <component :is="tag" :class="classes" :style="style">
    <slot />
  </component>
</template>
