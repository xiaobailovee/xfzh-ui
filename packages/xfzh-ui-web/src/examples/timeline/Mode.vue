<script setup lang="ts">
import { XfCol, XfRow, XfTimeline } from 'xfzh-ui-vue'
import type { XfTimelineItemData } from 'xfzh-ui-vue'

const items: XfTimelineItemData[] = [
  { time: '09-15', title: '起笔', content: '第一稿。' },
  { time: '09-22', title: '铺开', content: '补上导航。' },
  { time: '09-23', title: '刊出', content: '弹窗落地。' },
]
</script>

<template>
  <xf-row :gutter="24">
    <xf-col :span="8" :xs="24">
      <p>左侧</p>
      <xf-timeline :items="items" />
    </xf-col>
    <xf-col :span="8" :xs="24">
      <p>右侧</p>
      <xf-timeline mode="right" :items="items" />
    </xf-col>
    <xf-col :span="8" :xs="24">
      <p>交替</p>
      <xf-timeline mode="alternate" :items="items" />
    </xf-col>
  </xf-row>
</template>
