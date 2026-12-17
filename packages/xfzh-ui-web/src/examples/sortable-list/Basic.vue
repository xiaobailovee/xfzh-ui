<script setup lang="ts">
import { ref } from 'vue'
import { XfSortableList } from '@xfzh/ui'
import type { XfSortableItem } from '@xfzh/ui'

const items = ref<XfSortableItem[]>([
  { key: 'home', label: '首页' },
  { key: 'docs', label: '文档中心' },
  { key: 'examples', label: '示例展示' },
  { key: 'blog', label: '博客文章' },
  { key: 'about', label: '关于我们' },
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
