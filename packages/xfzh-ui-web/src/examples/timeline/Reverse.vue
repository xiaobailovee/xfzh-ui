<script setup lang="ts">
import { XfCol, XfRow, XfTimeline } from '@xfzh/ui'
import type { XfTimelineItemData } from '@xfzh/ui'

const items: XfTimelineItemData[] = [
  { time: '2026-09-15', title: '初稿', content: '确定章节结构与内容范围。' },
  { time: '2026-09-22', title: '定稿', content: '按章节顺序完成修订。' },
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
