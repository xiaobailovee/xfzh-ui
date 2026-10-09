<script setup lang="ts">
import { confirm, message, XfButton, XfSpace } from 'xfzh-ui-vue'

async function onDelete() {
  const ok = await confirm.danger('删除后无法恢复，确认继续？', '删除文件')
  message.info(ok ? '已确认删除' : '已取消')
}

async function onAlert() {
  await confirm.alert('草稿已保存到本地。')
}
</script>

<template>
  <xf-space>
    <xf-button type="danger" @click="onDelete">删除确认</xf-button>
    <xf-button @click="onAlert">仅提示</xf-button>
  </xf-space>
</template>
