<script setup lang="ts">
import { XfVirtualList } from '@xfzh/ui'

const items = Array.from({ length: 10000 }, (_, i) => `第 ${i + 1} 条记录 · xfzh`)
</script>

<template>
  <xf-virtual-list :items="items" :item-height="36" :height="260" class="list" />
</template>

<style scoped>
.list {
  border: 1px solid var(--xf-color-border);
  border-radius: var(--xf-radius-m);
}
</style>
