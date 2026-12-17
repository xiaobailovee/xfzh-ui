<script setup lang="ts">
import { XfDiffViewer } from '@xfzh/ui'

const lines = Array.from({ length: 16 }, (_, i) => `line ${i + 1}`)
const oldText = lines.join('\n')
const newLines = [...lines]
newLines[7] = 'line 8 changed'
newLines.splice(9, 0, 'inserted line')
const newText = newLines.join('\n')
</script>

<template>
  <xf-diff-viewer :old-text="oldText" :new-text="newText" :context="2" :max-height="260" title="折叠上下文" />
</template>
