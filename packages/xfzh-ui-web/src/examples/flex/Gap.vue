<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfFlex, XfSlider } from 'xfzh-ui-vue'

const gap = ref(12)
</script>

<template>
  <div class="doc-demo-play">
    <xf-flex :gap="gap">
      <xf-button>按钮一</xf-button>
      <xf-button type="primary">按钮二</xf-button>
      <xf-button type="primary" plain>按钮三</xf-button>
    </xf-flex>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">间距 {{ gap }}</span>
      <xf-slider v-model="gap" :min="0" :max="48" />
    </div>
  </div>
</template>
