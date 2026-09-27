<script setup lang="ts">
import { XfSpace, XfTag } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-space :size="8" align="center">
      <xf-tag size="sm">小号</xf-tag>
      <xf-tag>中号</xf-tag>
      <xf-tag size="lg">大号</xf-tag>
    </xf-space>
    <xf-space :size="8" align="center">
      <xf-tag type="primary" size="sm" round>小号</xf-tag>
      <xf-tag type="primary" round>中号</xf-tag>
      <xf-tag type="primary" size="lg" round>大号</xf-tag>
    </xf-space>
  </xf-space>
</template>
