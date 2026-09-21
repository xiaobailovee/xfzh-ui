<script setup lang="ts">
import { ref } from 'vue'
import { XfIcon, XfSlider, XfSpace } from 'xfzh-ui-vue'

const size = ref(24)
</script>

<template>
  <div class="doc-demo-play">
    <xf-space align="center">
      <xf-icon name="star" :size="size" />
      <span class="doc-demo-field">{{ size }}</span>
    </xf-space>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">尺寸</span>
      <xf-slider v-model="size" :min="12" :max="64" />
    </div>
  </div>
</template>
