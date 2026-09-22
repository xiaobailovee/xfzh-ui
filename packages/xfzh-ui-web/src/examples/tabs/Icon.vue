<script setup lang="ts">
import { XfTabs } from 'xfzh-ui-vue'
</script>

<template>
  <xf-tabs
    :items="[
      { name: 'home', label: '首页', icon: 'home', content: '回到概览。' },
      { name: 'notes', label: '札记', icon: 'book', content: '阅读与编辑。' },
      { name: 'settings', label: '设置', icon: 'settings', content: '偏好与主题。' },
    ]"
  />
</template>
