<script setup lang="ts">
import { XfButton, XfFlex } from 'xfzh-ui-vue'
</script>

<template>
  <xf-flex :gap="12">
    <xf-button>按钮</xf-button>
    <xf-button type="primary">主要按钮</xf-button>
    <xf-button type="primary" plain>朴素按钮</xf-button>
  </xf-flex>
</template>
