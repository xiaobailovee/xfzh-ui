<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfTree } from '@xfzh/ui'
import type { XfTreeNodeData, XfTreeNodeKey } from '@xfzh/ui'

const data = ref<XfTreeNodeData[]>([
  { key: 'east', label: '华东地区', isLeaf: false },
  { key: 'south', label: '华南地区', isLeaf: false },
  { key: 'west', label: '西南地区', isLeaf: false },
  { key: 'archive', label: '历史归档', isLeaf: true },
])

const loadedKeys = ref<XfTreeNodeKey[]>([])

/** 展开时才请求子级数据，延迟一段时间便于观察加载态。 */
function loadData(node: XfTreeNodeData): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      node.children = ['杭州', '南京', '上海'].map((city) => ({
        key: `${node.key}-${city}`,
        label: `${city}节点`,
        isLeaf: true,
      }))
      loadedKeys.value = [...loadedKeys.value, node.key]
      resolve()
    }, 600)
  })
}
</script>

<template>
  <xf-space direction="vertical" :size="12" style="width: 100%">
    <xf-tree v-model:loaded-keys="loadedKeys" :data="data" :load-data="loadData" />
    <p style="margin: 0; font-size: 13px; color: var(--xf-color-text-secondary)">
      已加载
      {{ loadedKeys.length }} 个节点。标记为叶子节点的项不会发起请求，重复展开也不会重复拉取。
    </p>
  </xf-space>
</template>
