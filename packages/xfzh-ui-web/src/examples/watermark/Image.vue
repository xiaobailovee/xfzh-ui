<script setup lang="ts">
import { XfWatermark } from 'xfzh-ui-vue'

const image =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="72" height="28" viewBox="0 0 72 28"><text x="36" y="19" text-anchor="middle" font-size="14" fill="rgba(46,139,168,0.28)" font-family="sans-serif">xfzh</text></svg>',
  )
</script>

<template>
  <xf-watermark :image="image" :width="72" :height="28" :gap="[120, 88]">
    <div class="doc-watermark-stage">
      <p>也可以用图片作为水印单元，适合放标识或签名。</p>
    </div>
  </xf-watermark>
</template>
