<script setup lang="ts">
import { ref } from 'vue'
import { XfSortableList } from '@xfzh/ui'
import type { XfSortableItem } from '@xfzh/ui'

const items = ref<XfSortableItem[]>([
  { key: '1', label: '固定项', disabled: true },
  { key: '2', label: '可拖动项一' },
  { key: '3', label: '可拖动项二' },
])
</script>

<template>
  <xf-sortable-list v-model="items" />
</template>
