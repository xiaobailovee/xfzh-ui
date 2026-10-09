<script setup lang="ts">
import { confirm, XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-button @click="confirm.info('这是一条信息确认。')">信息</xf-button>
    <xf-button @click="confirm.success('资料已同步。')">成功</xf-button>
    <xf-button @click="confirm.warning('该操作会影响线上数据。')">警告</xf-button>
    <xf-button type="danger" @click="confirm.danger('确认清空回收站？')">危险</xf-button>
  </xf-space>
</template>
