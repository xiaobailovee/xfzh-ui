<script setup lang="ts">
import { XfTabs } from 'xfzh-ui-vue'
</script>

<template>
  <xf-tabs
    centered
    :items="[
      { name: 'a', label: '札记', content: '标签在栏内居中。' },
      { name: 'b', label: '文库', content: '适合项数较少的页面。' },
    ]"
  />
</template>
