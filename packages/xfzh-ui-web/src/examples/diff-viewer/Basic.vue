<script setup lang="ts">
import { XfDiffViewer } from '@xfzh/ui'

const oldText = `{
  "theme": "light",
  "pageSize": 20,
  "showFooter": false
}`
const newText = `{
  "theme": "dark",
  "pageSize": 20,
  "showFooter": true
}`
</script>

<template>
  <xf-diff-viewer :old-text="oldText" :new-text="newText" title="settings.json" :labels="['旧配置', '新配置']" />
</template>
