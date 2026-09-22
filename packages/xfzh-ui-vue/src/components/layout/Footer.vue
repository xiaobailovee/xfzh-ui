<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { toCssSize, type XfFooterProps } from './layout'

defineOptions({ name: 'XfFooter' })

const props = withDefaults(defineProps<XfFooterProps>(), {
  height: 56,
  sticky: false,
  bordered: true,
  tag: 'footer',
})

const ns = useNamespace('footer')
const classes = computed(() => [
  ns.b(),
  ns.is('sticky', props.sticky),
  ns.is('bordered', props.bordered),
])
const style = computed(() => ({
  '--xf-layout-footer-height': toCssSize(props.height, '56px'),
}))
</script>

<template>
  <component :is="tag" :class="classes" :style="style">
    <slot />
  </component>
</template>
