<script setup lang="ts">
import { ref } from 'vue'
import { XfTree } from '@xfzh/ui'
import type { XfTreeNodeData } from '@xfzh/ui'

const data: XfTreeNodeData[] = [
  {
    key: 'design',
    label: '设计指南',
    children: [
      { key: 'color', label: '色彩' },
      { key: 'motion', label: '动效' },
      { key: 'typography', label: '字体' },
    ],
  },
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'basic', label: '基础组件' },
      { key: 'feedback', label: '反馈组件' },
      {
        key: 'nav',
        label: '导航组件',
        children: [
          { key: 'menu', label: '菜单' },
          { key: 'tabs', label: '标签页' },
        ],
      },
    ],
  },
  { key: 'changelog', label: '更新日志' },
]

const checked = ref<string[]>([])
</script>

<template>
  <xf-space direction="vertical" :size="12" style="width: 100%">
    <xf-tree v-model:checked-keys="checked" :data="data" checkable default-expand-all />
    <p style="margin: 0; font-size: 13px; color: var(--xf-color-text-secondary)">
      已勾选：{{ checked.length ? checked.join('、') : '无' }}
    </p>
  </xf-space>
</template>
