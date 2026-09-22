<script setup lang="ts">
import { computed, useSlots, type Slot } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { flattenVNodes, vnodeName, type XfLayoutProps } from './layout'

defineOptions({ name: 'XfLayout' })

const props = withDefaults(defineProps<XfLayoutProps>(), {
  direction: 'auto',
  hasSider: undefined,
  fill: false,
  tag: 'div',
})

const ns = useNamespace('layout')
const slots = useSlots()

const children = computed(() => flattenVNodes(((slots as { default?: Slot }).default?.() ?? [])))
const detectedSider = computed(() => children.value.some((node) => vnodeName(node) === 'XfSider'))
const detectedHeaderOrFooter = computed(() =>
  children.value.some((node) => {
    const name = vnodeName(node)
    return name === 'XfHeader' || name === 'XfFooter'
  }),
)
const hasSider = computed(() => props.hasSider ?? detectedSider.value)
const vertical = computed(() => {
  if (props.direction === 'vertical') return true
  if (props.direction === 'horizontal') return false
  if (props.hasSider) return false
  if (detectedHeaderOrFooter.value) return true
  return false
})

const classes = computed(() => [
  ns.b(),
  ns.is('vertical', vertical.value),
  ns.is('has-sider', hasSider.value && !vertical.value),
  ns.is('fill', props.fill),
])
</script>

<template>
  <component :is="tag" :class="classes">
    <slot />
  </component>
</template>
