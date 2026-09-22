<script setup lang="ts">
import { computed, inject } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { menuLevelKey, type XfMenuGroupProps } from './menu'

defineOptions({ name: 'XfMenuGroup' })

defineProps<XfMenuGroupProps>()

const ns = useNamespace('menu')
const level = inject(menuLevelKey, computed(() => 0))
const style = computed(() => ({
  '--xf-menu-level': String(level.value),
}))
</script>

<template>
  <div :class="ns.e('group')" role="group">
    <div v-if="title || $slots.title" :class="ns.e('group-title')" :style="style">
      <slot name="title">{{ title }}</slot>
    </div>
    <div :class="ns.e('group-list')">
      <slot />
    </div>
  </div>
</template>
