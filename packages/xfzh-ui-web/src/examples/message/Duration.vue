<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSlider, message } from 'xfzh-ui-vue'

const duration = ref(3000)
</script>

<template>
  <div class="doc-demo-play">
    <xf-button type="primary" @click="message.info({ content: '按所选时长自动关闭', duration })">
      弹出消息
    </xf-button>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">时长 {{ duration }} ms，0 为不自动关闭</span>
      <xf-slider v-model="duration" :min="0" :max="8000" :step="100" />
    </div>
  </div>
</template>
