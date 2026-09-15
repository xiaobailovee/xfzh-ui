<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'

defineOptions({ name: 'XfTitle' })

const props = withDefaults(
  defineProps<{
    level?: 1 | 2 | 3 | 4 | 5
  }>(),
  { level: 2 },
)

const ns = useNamespace('title')
const tag = computed(() => `h${props.level}`)
</script>

<template>
  <component :is="tag" :class="[ns.b(), ns.m(String(level))]">
    <slot />
  </component>
</template>
