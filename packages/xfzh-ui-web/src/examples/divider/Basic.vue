<script setup lang="ts">
import { XfDivider } from 'xfzh-ui-vue'
</script>

<template>
  <div>
    <span>段落</span>
    <xf-divider direction="vertical" />
    <span>文本</span>
    <xf-divider>标题</xf-divider>
    <xf-divider dashed content-position="left">左侧标题</xf-divider>
  </div>
</template>
