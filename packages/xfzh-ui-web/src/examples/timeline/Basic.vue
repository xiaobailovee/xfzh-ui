<script setup lang="ts">
import { XfTimeline } from '@xfzh/ui'
import type { XfTimelineItemData } from '@xfzh/ui'

const items: XfTimelineItemData[] = [
  { time: '2026-09-15', title: '立项', content: '确定首版内容结构与范围。' },
  { time: '2026-09-21', title: '修订', content: '补充开关与滑块的示例。' },
  { time: '2026-09-23', title: '发布', content: '完成校验并上线。' },
]
</script>

<template>
  <xf-timeline :items="items" />
</template>
