<script setup lang="ts">
import { ref } from 'vue'
import { XfTree } from 'xfzh-ui-vue'
import type { XfTreeNodeData } from 'xfzh-ui-vue'

const data: XfTreeNodeData[] = [
  {
    key: 'album',
    label: '溪蓝相册',
    children: [
      { key: '2025', label: '2025 年', children: [{ key: 'spring', label: '春日出行' }] },
      { key: '2026', label: '2026 年', children: [{ key: 'summer', label: '夏日海边' }] },
    ],
  },
  {
    key: 'trash',
    label: '回收站',
    disabled: true,
    children: [{ key: 'draft', label: '废弃草稿' }],
  },
]

const selectedKey = ref<string>()
</script>

<template>
  <p v-if="selectedKey">已选中：{{ selectedKey }}</p>
  <xf-tree v-model:selected-key="selectedKey" :data="data" default-expand-all />
</template>
