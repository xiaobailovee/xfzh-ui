<script setup lang="ts">
import { XfImage, XfSpace } from 'xfzh-ui-vue'

const fits = [
  { value: 'fill', label: '填充' },
  { value: 'contain', label: '包含' },
  { value: 'cover', label: '覆盖' },
  { value: 'none', label: '原始' },
  { value: 'scale-down', label: '缩小' },
] as const
</script>

<template>
  <xf-space :size="16" align="end">
    <div v-for="item in fits" :key="item.value" style="text-align: center">
      <xf-image src="/images/background.png" :fit="item.value" :width="140" :height="88" :preview="false" :alt="item.label" />
      <div style="margin-top: 8px">{{ item.label }}</div>
    </div>
  </xf-space>
</template>
