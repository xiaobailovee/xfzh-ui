<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfCard, XfOverlay } from 'xfzh-ui-vue'

const open = ref(false)
</script>

<template>
  <xf-button @click="open = true">自定义遮罩色</xf-button>
  <xf-overlay v-model="open" mask-color="rgb(46 139 168 / 28%)">
    <xf-card style="width: 280px">
      <p style="margin: 0 0 12px">使用主题主色作为遮罩。</p>
      <xf-button type="primary" @click="open = false">关闭</xf-button>
    </xf-card>
  </xf-overlay>
</template>
