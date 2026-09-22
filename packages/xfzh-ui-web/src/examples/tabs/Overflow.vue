<script setup lang="ts">
import { XfTabs } from 'xfzh-ui-vue'

const items = Array.from({ length: 12 }, (_, index) => ({
  name: String(index + 1),
  label: `札记 ${index + 1}`,
  content: `第 ${index + 1} 篇。`,
}))
</script>

<template>
  <div class="doc-tabs-narrow">
    <xf-tabs :items="items" />
  </div>
</template>
