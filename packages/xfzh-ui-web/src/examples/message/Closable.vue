<script setup lang="ts">
import { XfButton, XfSpace, message } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-button type="primary" @click="message.success({ content: '可手动关闭，仍会在 3 秒后消失', closable: true })">
      可关闭
    </xf-button>
    <xf-button @click="message.info({ content: '不会自动关闭，需手动关闭', duration: 0 })">
      不自动关闭
    </xf-button>
  </xf-space>
</template>
