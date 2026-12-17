<script setup lang="ts">
import { XfMarkdownViewer } from '@xfzh/ui'

const source = `### 快速上手

安装依赖：

\`\`\`bash
pnpm add @xfzh/ui
\`\`\`

在入口注册：

\`\`\`ts
import { createApp } from 'vue'
import XfzhUI from '@xfzh/ui'
import '@xfzh/ui/style.css'

createApp(App).use(XfzhUI).mount('#app')
\`\`\`

| 参数 | 说明 | 默认值 |
| --- | --- | :---: |
| theme | 亮暗主题 | light |
| size | 全局尺寸 | md |
`
</script>

<template>
  <xf-markdown-viewer :source="source" />
</template>
