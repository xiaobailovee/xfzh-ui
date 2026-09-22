<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { toCssSize, type XfHeaderProps } from './layout'

defineOptions({ name: 'XfHeader' })

const props = withDefaults(defineProps<XfHeaderProps>(), {
  height: 56,
  padding: 16,
  sticky: false,
  bordered: true,
  tag: 'header',
})

const ns = useNamespace('header')
const classes = computed(() => [
  ns.b(),
  ns.is('sticky', props.sticky),
  ns.is('bordered', props.bordered),
])
const style = computed(() => ({
  '--xf-layout-header-height': toCssSize(props.height, '56px'),
  '--xf-layout-header-padding': toCssSize(props.padding, '16px'),
}))
</script>

<template>
  <component :is="tag" :class="classes" :style="style">
    <slot />
  </component>
</template>
