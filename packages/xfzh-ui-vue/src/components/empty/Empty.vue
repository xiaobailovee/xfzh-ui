<script setup lang="ts">
import { useNamespace } from '../../composables/useNamespace'
import XfIcon from '../icon/Icon.vue'

defineOptions({ name: 'XfEmpty' })

defineProps<{
  description?: string
}>()

const ns = useNamespace('empty')
</script>

<template>
  <div :class="ns.b()">
    <div :class="ns.e('icon')">
      <slot name="icon">
        <xf-icon name="inbox" :size="30" />
      </slot>
    </div>
    <p :class="ns.e('description')">
      <slot name="description">{{ description ?? '暂无数据' }}</slot>
    </p>
    <div v-if="$slots.default" :class="ns.e('extra')">
      <slot />
    </div>
  </div>
</template>
