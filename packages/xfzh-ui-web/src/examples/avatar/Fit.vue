<script setup lang="ts">
import { XfAvatar, XfSpace } from 'xfzh-ui-vue'

const fits = [
  { value: 'cover', label: '覆盖' },
  { value: 'contain', label: '包含' },
] as const
</script>

<template>
  <xf-space :size="24" align="end">
    <div v-for="item in fits" :key="item.value" style="text-align: center">
      <xf-avatar src="/images/background.png" shape="square" :size="72" :fit="item.value" :alt="item.label" />
      <div style="margin-top: 8px">{{ item.label }}</div>
    </div>
  </xf-space>
</template>
