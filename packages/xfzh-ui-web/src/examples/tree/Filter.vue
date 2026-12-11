<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfTree } from '@xfzh/ui'
import type { XfTreeNodeData } from '@xfzh/ui'

const data: XfTreeNodeData[] = [
  {
    key: 'guide',
    label: '指南',
    children: [
      { key: 'intro', label: '介绍' },
      { key: 'install', label: '安装' },
      { key: 'quickstart', label: '快速开始' },
    ],
  },
  {
    key: 'components',
    label: '组件',
    children: [
      { key: 'button', label: '按钮 Button' },
      { key: 'input', label: '输入框 Input' },
      { key: 'table', label: '表格 Table' },
      { key: 'tree', label: '树形控件 Tree' },
    ],
  },
  { key: 'changelog', label: '更新日志' },
]

const query = ref('')

/** 命中节点保留，同时保留其子级与祖先，祖先自动展开。 */
function filterTreeNode(text: string, node: XfTreeNodeData) {
  return node.label.toLowerCase().includes(text.toLowerCase())
}
</script>

<template>
  <xf-space direction="vertical" :size="12" style="width: 100%">
    <xf-input v-model="query" placeholder="输入关键词筛选，例如「按钮」" clearable />
    <xf-tree
      :data="data"
      :filter-tree-node="filterTreeNode"
      :search-value="query"
      default-expand-all
    />
  </xf-space>
</template>
