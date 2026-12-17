<script setup lang="ts">
import { ref } from 'vue'
import { XfSortableList } from '@xfzh/ui'
import type { XfSortableItem } from '@xfzh/ui'

const items = ref<XfSortableItem[]>([
  { key: 'home', label: '首页' },
  { key: 'services', label: '服务管理' },
  { key: 'certs', label: '证书管理' },
  { key: 'audit', label: '审计日志' },
  { key: 'settings', label: '系统设置' },
])
</script>

<template>
  <div class="stack">
    <xf-sortable-list v-model="items" />
    <small>当前顺序：{{ items.map((item) => item.label).join(' → ') }}</small>
  </div>
</template>

<style scoped>
.stack { display: flex; flex-direction: column; gap: 8px; max-width: 380px; }
small { color: var(--xf-color-text-secondary); font-size: var(--xf-font-size-xs); }
</style>
