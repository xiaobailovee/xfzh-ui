<script setup lang="ts">
import { XfButton, XfTabs } from 'xfzh-ui-vue'
</script>

<template>
  <xf-tabs
    :items="[
      { name: 'a', label: '札记', content: '右侧可放置操作。' },
      { name: 'b', label: '文库', content: '与标签栏同一行。' },
    ]"
  >
    <template #extra-left>青墨</template>
    <template #extra>
      <xf-button size="sm" type="primary">新建</xf-button>
    </template>
  </xf-tabs>
</template>
