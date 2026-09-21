<script setup lang="ts">
import { XfLink, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space wrap>
    <xf-link :underline="false">无下划线</xf-link>
    <xf-link underline="hover">悬停显示</xf-link>
    <xf-link :underline="true">始终显示</xf-link>
  </xf-space>
</template>
