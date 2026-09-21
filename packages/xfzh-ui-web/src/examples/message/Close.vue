<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSpace, message } from 'xfzh-ui-vue'

const lastId = ref<number | null>(null)

function openOne() {
  lastId.value = message.info({ content: '不会自动关闭，可单独关闭或全部关闭', duration: 0 })
}

function closeLast() {
  if (lastId.value != null) {
    message.close(lastId.value)
    lastId.value = null
  }
}
</script>

<template>
  <xf-space wrap>
    <xf-button type="primary" @click="openOne">弹出一条</xf-button>
    <xf-button @click="closeLast">关闭上一条</xf-button>
    <xf-button @click="message.closeAll()">关闭全部</xf-button>
  </xf-space>
</template>
