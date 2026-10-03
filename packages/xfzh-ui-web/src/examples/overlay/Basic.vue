<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfCard, XfOverlay } from 'xfzh-ui-vue'

const open = ref(false)
</script>

<template>
  <xf-button type="primary" @click="open = true">打开遮罩</xf-button>
  <xf-overlay v-model="open">
    <xf-card style="width: 320px">
      <p style="margin: 0 0 12px">点击遮罩或下方按钮关闭。</p>
      <xf-button @click="open = false">关闭</xf-button>
    </xf-card>
  </xf-overlay>
</template>
