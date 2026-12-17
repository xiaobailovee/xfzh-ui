<script setup lang="ts">
import { XfMarkdownViewer } from '@xfzh/ui'

const source = `## 本周清单

- [x] 补齐树形控件拖拽
- [x] 修复分段控制器位置偏移
- [ ] 新增代码块组件
- [ ] 完善文档示例

---

链接示例：[组件库文档](https://ui.xfzh.top) 与未通过校验的 [危险链接](javascript:alert(1))。
`
</script>

<template>
  <xf-markdown-viewer :source="source" />
</template>
