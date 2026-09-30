<script setup lang="ts">
import { XfButton, XfEmpty } from 'xfzh-ui-vue'
</script>

<template>
  <div style="border: 1px dashed var(--xf-color-border); border-radius: 10px">
    <xf-empty description="收藏夹还是空的">
      <xf-button type="primary" size="sm">去逛逛</xf-button>
    </xf-empty>
  </div>
</template>
