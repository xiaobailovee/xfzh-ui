<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, notification } from 'xfzh-ui-vue'

const clicked = ref(0)

function open() {
  notification.open({
    title: '溪蓝留言',
    content: '点击整张通知卡片即可处理',
    duration: 0,
    onClick: () => {
      clicked.value += 1
    },
  })
}
</script>

<template>
  <xf-button type="primary" @click="open">打开可点击的通知</xf-button>
  <p v-if="clicked > 0">已点击 {{ clicked }} 次</p>
</template>
