<script setup lang="ts">
import { XfQrcode, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="24">
    <xf-qrcode value="square" dot="square" />
    <xf-qrcode value="rounded" dot="rounded" anchor="rounded" />
    <xf-qrcode value="dot" dot="dot" anchor="leaf" />
  </xf-space>
</template>
