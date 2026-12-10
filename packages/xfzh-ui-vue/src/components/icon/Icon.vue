<script setup lang="ts">
import { computed } from 'vue'
import { getIcon } from '@xfzh/icons'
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
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <template v-for="(node, i) in def.nodes" :key="i">
        <path v-if="node.tag === 'path'" v-bind="node.attrs" />
        <circle v-else-if="node.tag === 'circle'" v-bind="node.attrs" />
        <rect v-else-if="node.tag === 'rect'" v-bind="node.attrs" />
        <line v-else-if="node.tag === 'line'" v-bind="node.attrs" />
        <polyline v-else-if="node.tag === 'polyline'" v-bind="node.attrs" />
        <polygon v-else-if="node.tag === 'polygon'" v-bind="node.attrs" />
      </template>
    </svg>
  </i>
</template>
