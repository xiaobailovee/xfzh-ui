<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { toCssSize, type XfContentProps } from './layout'

defineOptions({ name: 'XfContent' })

const props = withDefaults(defineProps<XfContentProps>(), {
  padding: 16,
  overflow: 'auto',
  tag: 'main',
})

const ns = useNamespace('content')
const style = computed(() => ({
  '--xf-layout-content-padding': toCssSize(props.padding, '16px'),
  overflow: props.overflow,
}))
</script>

<template>
  <component :is="tag" :class="[ns.b()]" :style="style">
    <slot />
  </component>
</template>
