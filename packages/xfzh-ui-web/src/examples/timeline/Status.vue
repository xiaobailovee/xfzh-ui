<script setup lang="ts">
import { XfTimeline, XfTimelineItem } from '@xfzh/ui'
</script>

<template>
  <xf-timeline>
    <xf-timeline-item time="2026-12-10">
      <template #title>
        <span>1.0.1</span>
        <xf-tag type="warning" size="sm" round>问题修复</xf-tag>
      </template>
      修复按需导入解析器引用不存在的依赖包的问题。
    </xf-timeline-item>
    <xf-timeline-item time="2026-12-10" hollow>
      <template #title>
        <span>1.0.0</span>
        <xf-tag type="success" size="sm" round>正式发布</xf-tag>
      </template>
      首个正式版本发布，图标与设计变量内联至主包。
    </xf-timeline-item>
    <xf-timeline-item time="2026-10-03">
      <template #title>
        <span>0.4.0</span>
        <xf-tag type="primary" size="sm" round>阶段更新</xf-tag>
      </template>
      新增步骤条、下拉菜单与锚点组件。
    </xf-timeline-item>
    <xf-timeline-item time="2026-09-15" hollow>
      <template #title>
        <span>0.0.1</span>
        <xf-tag size="sm" round>初始版本</xf-tag>
      </template>
      完成基础组件的初始化。
    </xf-timeline-item>
  </xf-timeline>
</template>
