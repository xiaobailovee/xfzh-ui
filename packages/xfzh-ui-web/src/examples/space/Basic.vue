<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical">
    <xf-space>
      <xf-button>按钮</xf-button>
      <xf-button type="primary">主要按钮</xf-button>
    </xf-space>
    <xf-space direction="vertical" :size="12">
      <xf-button block>按钮一</xf-button>
      <xf-button block type="primary">按钮二</xf-button>
    </xf-space>
  </xf-space>
</template>
