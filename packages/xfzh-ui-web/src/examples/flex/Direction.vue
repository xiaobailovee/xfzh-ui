<script setup lang="ts">
import { XfButton, XfFlex } from 'xfzh-ui-vue'
</script>

<template>
  <xf-flex :gap="24">
    <xf-flex :gap="8">
      <xf-button>横向</xf-button>
      <xf-button type="primary">主要按钮</xf-button>
      <xf-button type="primary" plain>朴素按钮</xf-button>
    </xf-flex>
    <xf-flex vertical :gap="8">
      <xf-button>纵向</xf-button>
      <xf-button type="primary">主要按钮</xf-button>
      <xf-button type="primary" plain>朴素按钮</xf-button>
    </xf-flex>
  </xf-flex>
</template>
