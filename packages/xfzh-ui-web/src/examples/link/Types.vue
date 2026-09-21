<script setup lang="ts">
import { XfLink, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space wrap>
    <xf-link>默认</xf-link>
    <xf-link type="primary">主要</xf-link>
    <xf-link type="success">成功</xf-link>
    <xf-link type="warning">警告</xf-link>
    <xf-link type="danger">危险</xf-link>
    <xf-link type="info">信息</xf-link>
  </xf-space>
</template>
