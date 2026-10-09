<script setup lang="ts">
import { Comment, Fragment, Text, computed, useSlots, type Slot, type VNode } from 'vue'
import { useNamespace } from '../../composables/useNamespace'

defineOptions({ name: 'XfSpace' })

const props = withDefaults(
  defineProps<{
    direction?: 'horizontal' | 'vertical'
    size?: number | string
    align?: 'start' | 'center' | 'end' | 'baseline' | 'stretch'
    wrap?: boolean
  }>(),
  {
    direction: 'horizontal',
    size: 8,
    wrap: false,
  },
)

const ns = useNamespace('space')
const slots = useSlots()

function flatten(nodes: VNode[]): VNode[] {
  const result: VNode[] = []
  for (const node of nodes) {
    if (node.type === Comment) continue
    if (node.type === Fragment && Array.isArray(node.children)) {
      result.push(...flatten(node.children as VNode[]))
      continue
    }
    if (node.type === Text && String(node.children).trim() === '') continue
    result.push(node)
  }
  return result
}

const children = computed(() => {
  const render = (slots as { default?: Slot }).default
  return flatten(render?.() ?? [])
})

const gap = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))

const style = computed(() => ({
  gap: gap.value,
  alignItems:
    props.align === 'start'
      ? 'flex-start'
      : props.align === 'end'
        ? 'flex-end'
        : props.align,
  flexWrap: props.wrap ? ('wrap' as const) : ('nowrap' as const),
}))
</script>

<template>
  <div :class="[ns.b(), ns.m(direction)]" :style="style">
    <div v-for="(child, index) in children" :key="index" :class="ns.e('item')">
      <component :is="child" />
    </div>
  </div>
</template>
