<script setup lang="ts">
import type { ComponentStatus } from '../catalog'

defineProps<{
  status: ComponentStatus
}>()

const map = {
  done: '已完成',
  doing: '开发中',
  planned: '规划中',
}
</script>

<template>
  <span class="doc-badge" :class="`is-${status}`">{{ map[status] }}</span>
</template>
