<script setup lang="ts">
import { XfDescriptions, XfDescriptionsItem } from 'xfzh-ui-vue'
</script>

<template>
  <xf-descriptions title="不显示冒号" :colon="false">
    <xf-descriptions-item label="用户名">林风</xf-descriptions-item>
    <xf-descriptions-item label="手机号">138 0000 0000</xf-descriptions-item>
    <xf-descriptions-item label="居住地">杭州市</xf-descriptions-item>
  </xf-descriptions>
</template>
