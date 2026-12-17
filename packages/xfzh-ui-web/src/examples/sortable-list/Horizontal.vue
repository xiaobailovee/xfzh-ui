<script setup lang="ts">
import { ref } from 'vue'
import { XfSortableList } from '@xfzh/ui'
import type { XfSortableItem } from '@xfzh/ui'

const items = ref<XfSortableItem[]>([
  { key: 'a', label: '设计' },
  { key: 'b', label: '研发' },
  { key: 'c', label: '测试' },
  { key: 'd', label: '上线' },
])
</script>

<template>
  <xf-sortable-list v-model="items" horizontal />
</template>
