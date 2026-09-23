<script setup lang="ts">
import { XfTimeline } from 'xfzh-ui-vue'
import type { XfTimelineItemData } from 'xfzh-ui-vue'

const items: XfTimelineItemData[] = [
  { time: '09-15', title: '起笔', content: '第一稿' },
  { time: '09-21', title: '修订', content: '补示例' },
  { time: '09-22', title: '铺开', content: '导航' },
  { time: '09-23', title: '刊出', content: '弹窗' },
]

const mixed: XfTimelineItemData[] = items.map((item, index) =>
  index === 1 ? { ...item, placement: 'top' } : item,
)
</script>

<template>
  <p>内容在轴线下方</p>
  <xf-timeline direction="horizontal" :items="items" />
  <p>右侧模式，内容在轴线上方</p>
  <xf-timeline direction="horizontal" mode="right" :items="items" />
  <p>上下交替</p>
  <xf-timeline direction="horizontal" mode="alternate" :items="items" />
  <p>单个节点放到轴线上方</p>
  <xf-timeline direction="horizontal" :items="mixed" />
</template>
