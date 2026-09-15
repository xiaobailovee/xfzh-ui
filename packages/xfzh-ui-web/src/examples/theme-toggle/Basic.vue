<script setup lang="ts">
import { XfSpace, XfThemeToggle } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space align="center">
    <xf-theme-toggle />
    <xf-theme-toggle round />
    <span>点击切换亮色 / 暗色。默认从点击处向外扩散，覆盖整页。</span>
  </xf-space>
</template>
