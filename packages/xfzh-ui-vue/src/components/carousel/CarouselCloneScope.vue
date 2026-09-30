<script setup lang="ts">
import { inject, provide } from 'vue'
import { CAROUSEL_KEY } from './carousel'

/**
 * 克隆区作用域：内部的幻灯片登记时返回指定下标，不占用真实计数。
 * 模板为空片段，不在轨道里产生额外布局节点。
 */
defineOptions({ name: 'XfCarouselCloneScope' })

const props = defineProps<{
  index: number
}>()

const parent = inject(CAROUSEL_KEY, null)
if (parent) {
  provide(CAROUSEL_KEY, { ...parent, register: () => props.index })
}
</script>

<template>
  <slot />
</template>
