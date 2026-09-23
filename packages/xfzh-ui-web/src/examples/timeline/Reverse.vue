<script setup lang="ts">
import { XfCol, XfRow, XfTimeline } from 'xfzh-ui-vue'
import type { XfTimelineItemData } from 'xfzh-ui-vue'

const items: XfTimelineItemData[] = [
  { time: '2026-09-15', title: '初稿', content: '先把结构写出来。' },
  { time: '2026-09-22', title: '定稿', content: '按章节收束。' },
]
</script>

<template>
  <xf-row :gutter="32">
    <xf-col :span="12" :xs="24">
      <p>正序</p>
      <xf-timeline :items="items" />
    </xf-col>
    <xf-col :span="12" :xs="24">
      <p>倒序</p>
      <xf-timeline reverse :items="items" />
    </xf-col>
  </xf-row>
</template>
