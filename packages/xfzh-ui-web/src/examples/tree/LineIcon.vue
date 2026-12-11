<script setup lang="ts">
import { XfTree } from '@xfzh/ui'
import type { XfTreeNodeData } from '@xfzh/ui'

const data: XfTreeNodeData[] = [
  {
    key: 'src',
    label: 'src',
    icon: 'folder',
    children: [
      {
        key: 'components',
        label: 'components',
        icon: 'folder',
        children: [
          { key: 'button', label: 'Button.vue', icon: 'file' },
          { key: 'input', label: 'Input.vue', icon: 'file' },
        ],
      },
      { key: 'main', label: 'main.ts', icon: 'file' },
      { key: 'app', label: 'App.vue', icon: 'file' },
    ],
  },
  { key: 'pkg', label: 'package.json', icon: 'file' },
]
</script>

<template>
  <xf-tree :data="data" show-line show-icon default-expand-all />
</template>
