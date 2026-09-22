<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { toCssSize } from '../layout/layout'
import type { XfNavbarProps } from './navbar'

defineOptions({ name: 'XfNavbar' })

const props = withDefaults(defineProps<XfNavbarProps>(), {
  height: 56,
  bordered: true,
  sticky: false,
  ghost: false,
  theme: 'light',
  tag: 'div',
})

const ns = useNamespace('navbar')
const classes = computed(() => [
  ns.b(),
  ns.is('bordered', props.bordered),
  ns.is('sticky', props.sticky),
  ns.is('ghost', props.ghost),
  ns.is('dark', props.theme === 'dark'),
])
const style = computed(() => ({
  '--xf-navbar-height': toCssSize(props.height, '56px'),
}))
</script>

<template>
  <component :is="tag" :class="classes" :style="style">
    <div v-if="$slots.brand" :class="ns.e('brand')">
      <slot name="brand" />
    </div>
    <div :class="ns.e('body')">
      <slot />
    </div>
    <div v-if="$slots.extra" :class="ns.e('extra')">
      <slot name="extra" />
    </div>
  </component>
</template>
