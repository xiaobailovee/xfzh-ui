<script setup lang="ts">
import { XfSpace, XfTabs } from 'xfzh-ui-vue'

const items = [
  { name: 'a', label: '札记', content: '线型标签，底部指示条跟随当前项。' },
  { name: 'b', label: '文库', content: '切换时指示条平滑移动。' },
]
</script>

<template>
  <xf-space direction="vertical" :size="24">
    <xf-tabs type="line" :items="items" />
    <xf-tabs type="card" :items="items" />
    <xf-tabs type="border-card" :items="items" />
    <xf-tabs type="segment" :items="items" />
  </xf-space>
</template>
