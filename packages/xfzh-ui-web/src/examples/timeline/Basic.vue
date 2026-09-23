<script setup lang="ts">
import { XfTimeline } from 'xfzh-ui-vue'
import type { XfTimelineItemData } from 'xfzh-ui-vue'

const items: XfTimelineItemData[] = [
  { time: '2026-09-15', title: '起笔', content: '定下札记的第一稿结构。' },
  { time: '2026-09-21', title: '修订', content: '补上开关与滑块的示例。' },
  { time: '2026-09-23', title: '刊出', content: '弹窗可以按需配置底部按钮。' },
]
</script>

<template>
  <xf-timeline :items="items" />
</template>
