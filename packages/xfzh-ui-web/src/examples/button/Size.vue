<script setup lang="ts">
import { XfButton, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space align="center">
    <xf-button size="sm" type="primary">小型按钮</xf-button>
    <xf-button size="md" type="primary">默认按钮</xf-button>
    <xf-button size="lg" type="primary">大型按钮</xf-button>
    <xf-button type="primary" round>圆角按钮</xf-button>
    <xf-button type="primary" circle icon="plus" />
  </xf-space>
</template>
