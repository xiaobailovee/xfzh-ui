<script setup lang="ts">
import { XfDescriptions, XfDescriptionsItem } from 'xfzh-ui-vue'
</script>

<template>
  <xf-descriptions title="用户信息">
    <xf-descriptions-item label="用户名">林风</xf-descriptions-item>
    <xf-descriptions-item label="手机号">138 0000 0000</xf-descriptions-item>
    <xf-descriptions-item label="居住地">杭州市</xf-descriptions-item>
    <xf-descriptions-item label="备注" :span="2">组件库文档站点演示账号。</xf-descriptions-item>
    <xf-descriptions-item label="地址">余杭区文一西路</xf-descriptions-item>
  </xf-descriptions>
</template>
