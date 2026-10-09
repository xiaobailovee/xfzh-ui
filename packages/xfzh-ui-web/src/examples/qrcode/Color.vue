<script setup lang="ts">
import { XfQrcode, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="24">
    <xf-qrcode value="溪蓝" color="#2e8ba8" background="#ebf4f5" />
    <xf-qrcode value="朱砂" color="#c25b56" background="#f8ebea" />
  </xf-space>
</template>
