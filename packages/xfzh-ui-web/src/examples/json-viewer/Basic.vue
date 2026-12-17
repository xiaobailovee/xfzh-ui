<script setup lang="ts">
import { XfJsonViewer } from '@xfzh/ui'

const data = {
  id: 'A-1024',
  published: true,
  score: 96,
  tags: ['vue', 'design', 'frontend'],
  nested: { width: 120, height: 80, colors: [{ name: 'primary', weight: 1 }] },
  cover: null,
}
</script>

<template>
  <xf-json-viewer :data="data" root-name="item" :default-expand-depth="2" />
</template>
