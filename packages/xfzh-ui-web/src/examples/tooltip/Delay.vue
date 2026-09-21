<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfSlider, XfTooltip } from 'xfzh-ui-vue'

const delay = ref(300)
</script>

<template>
  <div class="doc-demo-play">
    <xf-tooltip content="延迟后显示" :delay="delay">
      <xf-button>悬停查看</xf-button>
    </xf-tooltip>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">延迟 {{ delay }} ms</span>
      <xf-slider v-model="delay" :min="0" :max="2000" :step="50" />
    </div>
  </div>
</template>
