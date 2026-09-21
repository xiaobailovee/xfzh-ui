<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSlider, XfSpace } from 'xfzh-ui-vue'

const size = ref(12)
</script>

<template>
  <div class="doc-demo-play">
    <xf-space :size="size">
      <xf-button>按钮一</xf-button>
      <xf-button type="primary">按钮二</xf-button>
      <xf-button type="primary" plain>按钮三</xf-button>
    </xf-space>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">间距 {{ size }}</span>
      <xf-slider v-model="size" :min="0" :max="48" />
    </div>
  </div>
</template>
