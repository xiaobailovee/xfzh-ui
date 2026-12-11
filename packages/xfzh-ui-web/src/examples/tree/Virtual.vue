<script setup lang="ts">
import { XfSpace, XfTree } from '@xfzh/ui'
import type { XfTreeNodeData } from '@xfzh/ui'

/**
 * 三层组织架构：50 个大区 × 3 个城市 × 4 家门店，全部展开共 800 行，
 * 用来演示层级结构下的虚拟滚动。
 */
const data: XfTreeNodeData[] = Array.from({ length: 50 }, (_, region) => ({
  key: `region-${region}`,
  label: `大区 ${String(region + 1).padStart(2, '0')}`,
  children: ['北区', '中南区', '南区'].map((city, cityIndex) => ({
    key: `region-${region}-city-${cityIndex}`,
    label: `城市 ${city}`,
    children: Array.from({ length: 4 }, (_, store) => ({
      key: `region-${region}-city-${cityIndex}-store-${store}`,
      label: `${city}门店 ${store + 1}`,
      isLeaf: true,
    })),
  })),
}))
</script>

<template>
  <xf-space direction="vertical" :size="12" style="width: 100%">
    <xf-tree :data="data" :height="260" :item-height="28" default-expand-all />
    <p style="margin: 0; font-size: 13px; color: var(--xf-color-text-secondary)">
      大区 → 城市 → 门店共 800 行，全部展开后仍只渲染可视区域内的行，滚动时按行高换算窗口。
    </p>
  </xf-space>
</template>
