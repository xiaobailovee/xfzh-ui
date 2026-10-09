<script setup lang="ts">
import { XfQrcode } from 'xfzh-ui-vue'

const icon =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#2e8ba8"/><text x="16" y="21" text-anchor="middle" font-size="12" fill="#fff" font-family="sans-serif">xf</text></svg>',
  )
</script>

<template>
  <xf-qrcode value="https://xfzh.ui" :icon="icon" :icon-size="32" level="H" />
</template>
