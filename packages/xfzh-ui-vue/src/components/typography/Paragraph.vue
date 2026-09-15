<script setup lang="ts">
import { computed } from 'vue'
import { useNamespace } from '../../composables/useNamespace'

defineOptions({ name: 'XParagraph' })

const props = defineProps<{
  ellipsis?: boolean
}>()

const ns = useNamespace('paragraph')
const classes = computed(() => [ns.b(), ns.is('ellipsis', props.ellipsis)])
</script>

<template>
  <p :class="classes">
    <slot />
  </p>
</template>
