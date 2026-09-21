<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space direction="vertical" :size="20">
    <xf-space>
      <xf-button>水平</xf-button>
      <xf-button type="primary">按钮二</xf-button>
      <xf-button type="primary" plain>按钮三</xf-button>
    </xf-space>
    <xf-space direction="vertical">
      <xf-button>垂直</xf-button>
      <xf-button type="primary">按钮二</xf-button>
      <xf-button type="primary" plain>按钮三</xf-button>
    </xf-space>
  </xf-space>
</template>
