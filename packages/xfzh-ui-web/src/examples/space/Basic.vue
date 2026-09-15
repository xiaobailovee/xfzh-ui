<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical">
    <xf-space>
      <xf-button>水平</xf-button>
      <xf-button type="primary">间距</xf-button>
    </xf-space>
    <xf-space direction="vertical" :size="12">
      <xf-button block>垂直一</xf-button>
      <xf-button block type="primary">垂直二</xf-button>
    </xf-space>
  </xf-space>
</template>
