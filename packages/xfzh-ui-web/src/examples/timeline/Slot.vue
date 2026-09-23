<script setup lang="ts">
import { XfIcon, XfTimeline, XfTimelineItem } from 'xfzh-ui-vue'
</script>

<template>
  <xf-timeline>
    <xf-timeline-item time="2026-09-15" title="起笔">
      默认插槽写正文，时间和标题也可以换成插槽。
    </xf-timeline-item>
    <xf-timeline-item type="success">
      <template #time>2026-09-22</template>
      <template #title>自定义节点</template>
      <template #dot>
        <xf-icon name="check" :size="14" />
      </template>
      节点插槽替换圆点。传入后节点会放大成圆形图标。
    </xf-timeline-item>
    <xf-timeline-item hollow color="#c4976a" title="颜色">
      空心节点配合自定义颜色。
    </xf-timeline-item>
  </xf-timeline>
</template>
