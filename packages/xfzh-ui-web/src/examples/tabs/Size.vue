<script setup lang="ts">
import { XfSpace, XfTabs } from 'xfzh-ui-vue'

const items = [
  { name: 'a', label: '札记', content: '小号。' },
  { name: 'b', label: '文库', content: '与控件尺寸档位一致。' },
]
</script>

<template>
  <xf-space direction="vertical" :size="20">
    <xf-tabs size="sm" :items="items" />
    <xf-tabs size="md" :items="items" />
    <xf-tabs size="lg" :items="items" />
  </xf-space>
</template>
