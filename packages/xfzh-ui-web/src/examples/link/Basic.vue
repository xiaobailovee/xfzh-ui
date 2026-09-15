<script setup lang="ts">
import { XfLink, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-link type="primary">主要链接</xf-link>
    <xf-link type="primary" href="https://github.com" target="_blank" icon="external">外部链接</xf-link>
    <xf-link disabled>禁用链接</xf-link>
    <xf-link :underline="true">带下划线</xf-link>
  </xf-space>
</template>
