<script setup lang="ts">
import { XfCodeBlock } from '@xfzh/ui'

const html = `<!-- 页面结构 -->
<div class="app">
  <button type="button" data-id="submit">提交</button>
</div>`
const css = `.app {
  display: flex;
  gap: 12px;
  color: #2e8ba8;
}`
const json = `{
  "name": "@xfzh/ui",
  "version": "1.2.0",
  "private": false,
  "keywords": ["vue", "components"]
}`
</script>

<template>
  <div class="stack">
    <xf-code-block :code="html" language="html" title="index.html" />
    <xf-code-block :code="css" language="css" title="app.css" />
    <xf-code-block :code="json" language="json" title="package.json" />
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
