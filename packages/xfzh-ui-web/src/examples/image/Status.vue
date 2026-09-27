<script setup lang="ts">
import { XfImage, XfSpace } from 'xfzh-ui-vue'
</script>

<template>
  <xf-space :size="16" align="end">
    <div style="text-align: center">
      <xf-image src="/images/missing.png" :width="140" :height="100" alt="失败">
        <template #error>加载失败</template>
      </xf-image>
      <div style="margin-top: 8px">失败占位</div>
    </div>
    <div style="text-align: center">
      <xf-image src="/images/missing.png" fallback="/images/background.png" :width="200" :height="100" alt="备用图" :preview="false" />
      <div style="margin-top: 8px">备用图</div>
    </div>
  </xf-space>
</template>
