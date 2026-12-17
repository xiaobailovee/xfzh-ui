<script setup lang="ts">
import { XfDiffViewer } from '@xfzh/ui'

const oldText = `export function greet(name) {
  return 'hello ' + name
}`
const newText = `export function greet(name: string) {
  return \`hello \${name}\`
}`
</script>

<template>
  <xf-diff-viewer :old-text="oldText" :new-text="newText" language="ts" title="greet.ts" />
</template>
