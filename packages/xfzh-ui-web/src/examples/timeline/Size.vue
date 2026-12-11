<script setup lang="ts">
import { XfCol, XfRow, XfTimeline } from '@xfzh/ui'
import type { XfSize } from '@xfzh/ui'
import type { XfTimelineItemData } from '@xfzh/ui'

const items: XfTimelineItemData[] = [
  { time: '09-15', title: '立项', content: '完成首版内容。' },
  { time: '09-23', title: '发布', content: '通过校验并上线。', icon: 'check' },
]

const sizes: { size: XfSize; label: string }[] = [
  { size: 'sm', label: '小' },
  { size: 'md', label: '中' },
  { size: 'lg', label: '大' },
]
</script>

<template>
  <xf-row :gutter="24">
    <xf-col v-for="item in sizes" :key="item.size" :span="8" :xs="24">
      <p>{{ item.label }}</p>
      <xf-timeline :size="item.size" :items="items" />
    </xf-col>
  </xf-row>
</template>
