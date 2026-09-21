<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space wrap>
    <xf-button type="primary" loading>提交中</xf-button>
    <xf-button loading>加载中</xf-button>
    <xf-button type="primary" circle loading />
  </xf-space>
</template>
