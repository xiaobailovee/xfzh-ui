<script setup lang="ts">
import { XfDescriptions, XfDescriptionsItem } from 'xfzh-ui-vue'
</script>

<template>
  <xf-descriptions title="产品说明" layout="vertical" bordered :column="3">
    <xf-descriptions-item label="产品">溪浮札痕 UI</xf-descriptions-item>
    <xf-descriptions-item label="版本">0.3.14</xf-descriptions-item>
    <xf-descriptions-item label="许可">MIT</xf-descriptions-item>
    <xf-descriptions-item label="说明" :span="3">Vue 3 组件库，主题变量与框架解耦。</xf-descriptions-item>
  </xf-descriptions>
</template>
