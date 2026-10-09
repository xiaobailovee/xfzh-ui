<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfQrcode } from 'xfzh-ui-vue'

const qr = ref<{ download: (name?: string) => void } | null>(null)
</script>

<template>
  <xf-space direction="vertical" :size="12">
    <xf-qrcode ref="qr" value="https://xfzh.ui" />
    <xf-button type="primary" @click="qr?.download('xfzh-qrcode.png')">下载二维码</xf-button>
  </xf-space>
</template>
