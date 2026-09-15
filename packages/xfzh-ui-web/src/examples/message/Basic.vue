<script setup lang="ts">
import { XfButton, XfSpace, message } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-button type="primary" @click="message.success('这是一条成功消息')">成功</xf-button>
    <xf-button @click="message.info('这是一条消息提示')">信息</xf-button>
    <xf-button type="warning" @click="message.warning('这是一条警告消息')">警告</xf-button>
    <xf-button type="danger" @click="message.danger('这是一条错误消息')">错误</xf-button>
  </xf-space>
</template>
