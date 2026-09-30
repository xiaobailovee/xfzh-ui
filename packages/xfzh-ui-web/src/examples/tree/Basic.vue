<script setup lang="ts">
import { ref } from 'vue'
import { XfTree } from 'xfzh-ui-vue'
import type { XfTreeNodeData } from 'xfzh-ui-vue'

const data: XfTreeNodeData[] = [
  {
    key: 'xfzh',
    label: '溪浮札痕',
    children: [
      {
        key: 'guide',
        label: '设计指南',
        children: [
          { key: 'color', label: '色彩' },
          { key: 'motion', label: '动效' },
        ],
      },
      {
        key: 'components',
        label: '组件',
        children: [
          { key: 'basic', label: '基础组件' },
          { key: 'feedback', label: '反馈组件' },
        ],
      },
    ],
  },
  { key: 'log', label: '更新日志' },
]
</script>

<template>
  <xf-tree :data="data" :default-expanded-keys="['xfzh']" />
</template>
