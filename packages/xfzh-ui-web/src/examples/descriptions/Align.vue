<script setup lang="ts">
import { XfDescriptions, XfDescriptionsItem } from 'xfzh-ui-vue'
</script>

<template>
  <xf-descriptions title="对齐方式" bordered :column="1" :label-width="120">
    <xf-descriptions-item label="左对齐标签" label-align="left" align="left">左侧正文，适合普通说明。</xf-descriptions-item>
    <xf-descriptions-item label="居中标签" label-align="center" align="center">居中正文，适合短状态。</xf-descriptions-item>
    <xf-descriptions-item label="右对齐标签" label-align="right" align="right">右侧正文，适合金额或编号。</xf-descriptions-item>
  </xf-descriptions>
</template>
