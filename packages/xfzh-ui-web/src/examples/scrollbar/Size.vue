<script setup lang="ts">
import { XfFlex, XfScrollbar } from 'xfzh-ui-vue'
</script>

<template>
  <xf-flex :gap="16">
    <xf-scrollbar size="sm" always :height="160" style="flex: 1">
      <p v-for="n in 14" :key="n" class="doc-scroll-line">细滚动条。第 {{ n }} 行。</p>
    </xf-scrollbar>
    <xf-scrollbar size="md" always :height="160" style="flex: 1">
      <p v-for="n in 14" :key="n" class="doc-scroll-line">默认滚动条。第 {{ n }} 行。</p>
    </xf-scrollbar>
    <xf-scrollbar size="lg" always :height="160" style="flex: 1">
      <p v-for="n in 14" :key="n" class="doc-scroll-line">粗滚动条。第 {{ n }} 行。</p>
    </xf-scrollbar>
  </xf-flex>
</template>
