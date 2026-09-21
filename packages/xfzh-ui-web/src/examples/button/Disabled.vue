<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space wrap>
    <xf-button disabled>默认按钮</xf-button>
    <xf-button type="primary" disabled>主要按钮</xf-button>
    <xf-button type="primary" plain disabled>朴素按钮</xf-button>
    <xf-button text disabled>文字按钮</xf-button>
  </xf-space>
</template>
