<script setup lang="ts">
import { XfButton, XfSpace, notification } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-button type="primary" @click="notification.open({ title: '可手动关闭', content: '点击右上角关闭，或等待自动消失', duration: 0 })">
      手动关闭
    </xf-button>
    <xf-button @click="notification.open({ title: '不可关闭', content: '不显示关闭按钮，到时自动消失', closable: false })">
      隐藏关闭按钮
    </xf-button>
    <xf-button @click="notification.open({ title: '稍等片刻', content: '这条通知 8 秒后消失', duration: 8000 })">
      自定义时长
    </xf-button>
  </xf-space>
</template>
