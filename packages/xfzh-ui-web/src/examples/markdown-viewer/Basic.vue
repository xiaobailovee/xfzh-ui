<script setup lang="ts">
import { XfMarkdownViewer } from '@xfzh/ui'

const source = `## 溪浮札痕 UI

一套基于 **Vue 3** 与 *TypeScript* 的桌面端组件库，内置亮色与暗色双主题。

- 组件按需注册，体积可控
- 主题变量统一收口
- 支持 \`v-model\` 双向绑定

> 把常用的交互整合成组件，而不是重复拼装。
`
</script>

<template>
  <xf-markdown-viewer :source="source" />
</template>
