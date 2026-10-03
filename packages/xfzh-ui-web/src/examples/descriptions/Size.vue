<script setup lang="ts">
import { XfDescriptions, XfDescriptionsItem } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="24" style="width: 100%">
    <xf-descriptions title="小尺寸" size="sm" bordered>
      <xf-descriptions-item label="城市">杭州</xf-descriptions-item>
      <xf-descriptions-item label="区县">余杭</xf-descriptions-item>
      <xf-descriptions-item label="邮编">311100</xf-descriptions-item>
    </xf-descriptions>
    <xf-descriptions title="默认尺寸" size="md" bordered>
      <xf-descriptions-item label="城市">杭州</xf-descriptions-item>
      <xf-descriptions-item label="区县">余杭</xf-descriptions-item>
      <xf-descriptions-item label="邮编">311100</xf-descriptions-item>
    </xf-descriptions>
    <xf-descriptions title="大尺寸" size="lg" bordered>
      <xf-descriptions-item label="城市">杭州</xf-descriptions-item>
      <xf-descriptions-item label="区县">余杭</xf-descriptions-item>
      <xf-descriptions-item label="邮编">311100</xf-descriptions-item>
    </xf-descriptions>
  </xf-space>
</template>
