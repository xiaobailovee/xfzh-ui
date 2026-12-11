<script setup lang="ts">
import { XfCol, XfRow, XfTimeline } from '@xfzh/ui'
import type { XfTimelineItemData } from '@xfzh/ui'

const items: XfTimelineItemData[] = [
  { time: '2026-09-22', title: '导航', content: '栅格、布局、菜单、导航栏、面包屑与标签页。' },
  { time: '2026-09-23', title: '弹窗', content: '底部按钮支持自定义配置。' },
]
</script>

<template>
  <xf-row :gutter="32">
    <xf-col :span="12" :xs="24">
      <p>文案</p>
      <xf-timeline pending="下一批组件整理中" :items="items" />
    </xf-col>
    <xf-col :span="12" :xs="24">
      <p>自定义尾节点</p>
      <xf-timeline pending :items="items">
        <template #pending>后续节点将陆续补充。</template>
      </xf-timeline>
    </xf-col>
  </xf-row>
</template>
