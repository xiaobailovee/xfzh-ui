<script setup lang="ts">
import { XfTabs } from 'xfzh-ui-vue'
</script>

<template>
  <xf-tabs
    stretch
    :items="[
      { name: 'a', label: '札记', content: '三项均分宽度。' },
      { name: 'b', label: '文库', content: '适合通栏导航。' },
      { name: 'c', label: '检索', content: '标签拉满父宽。' },
    ]"
  />
</template>
