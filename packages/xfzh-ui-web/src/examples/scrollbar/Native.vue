<script setup lang="ts">
import { XfScrollbar } from 'xfzh-ui-vue'
</script>

<template>
  <xf-scrollbar native :height="180">
    <p v-for="n in 16" :key="n" class="doc-scroll-line">使用主题提供的原生细滚动条。第 {{ n }} 行。</p>
  </xf-scrollbar>
</template>
