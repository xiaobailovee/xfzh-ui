<script setup lang="ts">
import { XfTimeline } from 'xfzh-ui-vue'
import type { XfTimelineItemData } from 'xfzh-ui-vue'

const items: XfTimelineItemData[] = [
  { time: '09-15', title: '主要', content: '默认使用主色实心节点。', type: 'primary' },
  { time: '09-16', title: '成功', content: '完成一项时使用成功色。', type: 'success' },
  { time: '09-17', title: '警告', content: '需要留意的节点。', type: 'warning' },
  { time: '09-18', title: '危险', content: '失败或回退。', type: 'danger' },
  { time: '09-19', title: '信息', content: '补充说明。', type: 'info' },
  { time: '09-20', title: '空心', content: '日常更新可以用空心节点与阶段更新区分。', hollow: true },
  { time: '09-21', title: '图标', content: '节点可以换成图标。', type: 'success', icon: 'check' },
  { time: '09-22', title: '自定义颜色', content: '颜色优先于语义色。', color: '#c4976a', hollow: true },
]
</script>

<template>
  <xf-timeline :items="items" />
</template>
