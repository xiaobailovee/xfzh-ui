<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSpin } from 'xfzh-ui-vue'

const fullscreen = ref(false)

function show() {
  fullscreen.value = true
  window.setTimeout(() => {
    fullscreen.value = false
  }, 2000)
}
</script>

<template>
  <xf-space>
    <xf-button type="primary" @click="show">全屏加载 2 秒</xf-button>
    <xf-spin :loading="true" size="sm" />
    <xf-spin :loading="true" size="md" />
    <xf-spin :loading="true" size="lg" />
  </xf-space>
  <xf-spin :loading="fullscreen" fullscreen text="正在载入页面" />
</template>
