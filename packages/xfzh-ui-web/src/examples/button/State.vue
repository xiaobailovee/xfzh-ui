<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-button type="primary" icon="search">搜索</xf-button>
    <xf-button type="primary" loading>加载中</xf-button>
    <xf-button disabled>禁用按钮</xf-button>
    <xf-button type="primary" disabled>禁用按钮</xf-button>
  </xf-space>
</template>
