<script setup lang="ts">
import { XfSpace, XfTag } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-space :size="8">
      <xf-tag>默认</xf-tag>
      <xf-tag type="primary">主要</xf-tag>
      <xf-tag type="success">成功</xf-tag>
      <xf-tag type="warning">警告</xf-tag>
      <xf-tag type="danger">危险</xf-tag>
      <xf-tag type="info">信息</xf-tag>
    </xf-space>
    <xf-space :size="8">
      <xf-tag plain>默认</xf-tag>
      <xf-tag type="primary" plain>主要</xf-tag>
      <xf-tag type="success" plain>成功</xf-tag>
      <xf-tag type="warning" plain>警告</xf-tag>
      <xf-tag type="danger" plain>危险</xf-tag>
      <xf-tag type="info" plain>信息</xf-tag>
    </xf-space>
  </xf-space>
</template>
