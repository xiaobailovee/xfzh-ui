<script setup lang="ts">
import { ref } from 'vue'
import { XfTree } from '@xfzh/ui'
import type { XfTreeNodeData } from '@xfzh/ui'

const data: XfTreeNodeData[] = [
  {
    key: 'album',
    label: '溪蓝相册',
    children: [
      {
        key: '2025',
        label: '2025 年',
        children: [
          { key: 'spring', label: '春日出行' },
          { key: 'summer', label: '夏日海边' },
        ],
      },
      { key: '2026', label: '2026 年', children: [{ key: 'autumn', label: '秋日山林' }] },
    ],
  },
  { key: 'trash', label: '回收站' },
]

const selected = ref<string[]>(['spring', 'autumn'])
</script>

<template>
  <xf-space direction="vertical" :size="12" style="width: 100%">
    <xf-tree v-model:selected-keys="selected" :data="data" multiple default-expand-all />
    <p style="margin: 0; font-size: 13px; color: var(--xf-color-text-secondary)">
      已选中 {{ selected.length }} 项{{ selected.length ? '：' + selected.join('、') : '' }}
    </p>
  </xf-space>
</template>
