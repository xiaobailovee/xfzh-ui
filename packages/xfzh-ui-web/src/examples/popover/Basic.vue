<script setup lang="ts">
import { XfButton, XfPopover } from 'xfzh-ui-vue'
</script>

<template>
  <xf-popover placement="bottom" :width="260">
    <xf-button plain>点击打开卡片</xf-button>
    <template #content="{ close }">
      <p style="margin: 0 0 8px; font-weight: 600">溪浮札痕 · 0.1.0</p>
      <p style="margin: 0 0 12px; font-size: var(--xf-font-size-s); color: var(--xf-color-text-secondary)">
        设计 token 与框架解耦，可在后续 React 实现中复用。
      </p>
      <xf-button size="sm" type="primary" @click="close()">知道了</xf-button>
    </template>
  </xf-popover>
</template>
