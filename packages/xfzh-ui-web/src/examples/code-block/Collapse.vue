<script setup lang="ts">
import { XfCodeBlock } from '@xfzh/ui'

const lines = Array.from({ length: 24 }, (_, i) => `const line${i + 1} = ${i + 1} // 第 ${i + 1} 行`)
const code = lines.join('\n')
</script>

<template>
  <xf-code-block :code="code" language="ts" title="long-file.ts" collapsible default-collapsed :collapse-lines="8" />
</template>
