<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfImageCropper } from '@xfzh/ui'

const cropper = ref<InstanceType<typeof XfImageCropper> | null>(null)
const preview = ref('')
const src = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2e8ba8"/><stop offset="0.55" stop-color="#c4976a"/><stop offset="1" stop-color="#cb5753"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><circle cx="400" cy="250" r="130" fill="#fbf7ef" opacity="0.85"/><text x="400" y="262" text-anchor="middle" font-size="36" font-family="sans-serif" fill="#2a2e30">xfzh</text></svg>`)

async function crop() {
  const result = await cropper.value?.crop()
  if (result) preview.value = result.dataUrl
}
</script>

<template>
  <div class="stack">
    <xf-image-cropper ref="cropper" :src="src" :width="380" :height="240" :aspect-ratio="1" />
    <div class="row">
      <xf-button type="primary" size="sm" @click="crop">裁剪</xf-button>
      <img v-if="preview" :src="preview" alt="裁剪结果" class="preview" />
    </div>
  </div>
</template>

<style scoped>
.stack { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }
.row { display: flex; align-items: center; gap: 12px; }
.preview { width: 72px; height: 72px; border-radius: var(--xf-radius-m); border: 1px solid var(--xf-color-border); }
</style>
