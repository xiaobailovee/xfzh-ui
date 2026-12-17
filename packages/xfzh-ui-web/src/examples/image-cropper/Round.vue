<script setup lang="ts">
import { XfImageCropper } from '@xfzh/ui'

const src = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#e8eef3"/><circle cx="300" cy="300" r="210" fill="#2e8ba8"/><text x="300" y="318" text-anchor="middle" font-size="64" font-family="sans-serif" fill="#fff">XF</text></svg>`)}`
</script>

<template>
  <xf-image-cropper :src="src" shape="round" :width="240" :height="240" :aspect-ratio="1" upload-text="" />
</template>
