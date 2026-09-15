<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space align="center">
    <xf-button size="sm" type="primary">小</xf-button>
    <xf-button size="md" type="primary">中</xf-button>
    <xf-button size="lg" type="primary">大</xf-button>
    <xf-button type="primary" round>圆角</xf-button>
    <xf-button type="primary" circle icon="plus" />
  </xf-space>
</template>
