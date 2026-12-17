<script setup lang="ts">
import { XfCodeBlock } from '@xfzh/ui'

const code = `import { XfButton } from '@xfzh/ui'

export function greet(name: string) {
  // 打印问候语
  return \`你好，\${name}！\`
}`
</script>

<template>
  <xf-code-block :code="code" language="ts" title="greet.ts" />
</template>
