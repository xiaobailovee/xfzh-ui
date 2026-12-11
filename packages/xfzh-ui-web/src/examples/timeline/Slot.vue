<script setup lang="ts">
import { XfIcon, XfTimeline, XfTimelineItem } from '@xfzh/ui'
</script>

<template>
  <xf-timeline>
    <xf-timeline-item time="2026-09-15" title="立项">
      默认插槽用于正文，时间与标题可通过插槽自定义。
    </xf-timeline-item>
    <xf-timeline-item type="success">
      <template #time>2026-09-22</template>
      <template #title>自定义节点</template>
      <template #dot>
        <xf-icon name="check" :size="14" />
      </template>
      节点插槽用于替换圆点，传入后节点会放大为圆形图标。
    </xf-timeline-item>
    <xf-timeline-item hollow color="#c4976a" title="自定义颜色">
      空心节点可配合自定义颜色使用。
    </xf-timeline-item>
  </xf-timeline>
</template>
