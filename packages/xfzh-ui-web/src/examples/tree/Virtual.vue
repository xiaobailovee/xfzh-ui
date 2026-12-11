<script setup lang="ts">
import { XfSpace, XfTree } from '@xfzh/ui'
import type { XfTreeNodeData } from '@xfzh/ui'

/** A flat list long enough that rendering every row would be wasteful. */
const data: XfTreeNodeData[] = Array.from({ length: 1000 }, (_, index) => ({
  key: `item-${index}`,
  label: `节点 ${index + 1}`,
  isLeaf: true,
}))
</script>

<template>
  <xf-space direction="vertical" :size="12" style="width: 100%">
    <xf-tree :data="data" :height="240" :item-height="28" />
    <p style="margin: 0; font-size: 13px; color: var(--xf-color-text-secondary)">
      共 1000 个节点，仅渲染可视区域内的行，滚动时按行高换算显示窗口。
    </p>
  </xf-space>
</template>
