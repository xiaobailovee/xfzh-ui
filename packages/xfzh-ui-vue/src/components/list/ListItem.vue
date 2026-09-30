<script setup lang="ts">
import { computed, inject } from 'vue'
import { useNamespace } from '../../composables/useNamespace'
import { LIST_KEY } from './list'
import type { XfListItemProps } from './list'

defineOptions({ name: 'XfListItem' })

const props = withDefaults(defineProps<XfListItemProps>(), {
  extra: undefined,
})

const ns = useNamespace('list')
const list = inject(LIST_KEY, null)

const size = computed(() => list?.size() ?? 'md')
</script>

<template>
  <li :class="[ns.e('item'), ns.em('item', size)]">
    <div :class="ns.e('content')">
      <slot />
    </div>
    <div v-if="extra || $slots.extra" :class="ns.e('extra')">
      <slot name="extra">{{ extra }}</slot>
    </div>
  </li>
</template>
