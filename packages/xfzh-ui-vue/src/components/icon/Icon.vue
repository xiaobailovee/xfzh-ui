<script setup lang="ts">
import { computed } from 'vue'
import { getIcon } from 'xfzh-icons'
import { useNamespace } from '../../composables/useNamespace'

defineOptions({ name: 'XfIcon' })

const props = withDefaults(
  defineProps<{
    name: string
    size?: number | string
    color?: string
    spin?: boolean
  }>(),
  { size: 18 },
)

const ns = useNamespace('icon')
const def = computed(() => getIcon(props.name))
const px = computed(() => (typeof props.size === 'number' ? `${props.size}px` : props.size))
</script>

<template>
  <i
    :class="[ns.b(), ns.is('spin', spin)]"
    :style="{ color, width: px, height: px, fontSize: px }"
    role="img"
    :aria-label="name"
    :aria-hidden="false"
  >
    <svg
      v-if="def"
      :viewBox="def.viewBox"
      fill="none"
      stroke="currentColor"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path v-for="(d, i) in def.paths" :key="i" :d="d" />
    </svg>
  </i>
</template>
