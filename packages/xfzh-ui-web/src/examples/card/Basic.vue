<script setup lang="ts">
import { XfButton, XfCard, XfTag } from 'xfzh-ui-vue'
</script>

<template>
  <xf-card header="溪浮札痕" style="max-width: 420px">
    <p style="margin: 0">基于 Vue 3 的组件库，设计 token 与框架解耦，可在后续 React 实现中复用。</p>
    <template #footer>
      <xf-space :size="8" style="display: flex; justify-content: flex-end">
        <xf-tag type="primary" size="sm">0.1.0</xf-tag>
        <xf-button size="sm" plain>查看详情</xf-button>
      </xf-space>
    </template>
  </xf-card>
</template>
