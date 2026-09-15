<script setup lang="ts">
import { XfButton, XfSpace, message } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space>
    <xf-button
      type="primary"
      @click="message.open({ content: '自定义图标', icon: 'star', color: '#c4976a' })"
    >
      自定义图标
    </xf-button>
    <xf-button
      @click="message.success({ content: '自定义文字颜色', color: '#2e8ba8', icon: 'badge-check' })"
    >
      自定义颜色
    </xf-button>
  </xf-space>
</template>
