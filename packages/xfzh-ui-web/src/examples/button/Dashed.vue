<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space wrap>
    <xf-button dashed>默认按钮</xf-button>
    <xf-button type="primary" dashed>主要按钮</xf-button>
    <xf-button type="success" dashed>成功按钮</xf-button>
    <xf-button type="warning" dashed>警告按钮</xf-button>
    <xf-button type="danger" dashed>危险按钮</xf-button>
  </xf-space>
</template>
