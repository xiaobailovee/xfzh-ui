<script setup lang="ts">
import { XfButton, XfSpace, message } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-button type="primary" @click="message.success('写进札里了')">成功</xf-button>
    <xf-button @click="message.info('一条淡墨提示')">信息</xf-button>
    <xf-button type="warning" @click="message.warning('还没落款')">警告</xf-button>
    <xf-button type="danger" @click="message.danger('这一笔无法收回')">危险</xf-button>
  </xf-space>
</template>
