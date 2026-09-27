<script setup lang="ts">
import { XfImage } from 'xfzh-ui-vue'
</script>

<template>
  <div style="height: 160px; overflow: auto; border: 1px solid var(--xf-color-border); border-radius: 10px">
    <div style="height: 220px" />
    <xf-image lazy src="/images/background.png" :width="280" :height="140" alt="店铺" :preview="false">
      <template #placeholder>加载中</template>
    </xf-image>
  </div>
</template>
