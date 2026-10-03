<script setup lang="ts">
import { XfScrollbar } from 'xfzh-ui-vue'
</script>

<template>
  <xf-scrollbar always :height="180">
    <p v-for="n in 18" :key="n" class="doc-scroll-line">滚动条始终显示，不需要悬停。第 {{ n }} 行。</p>
  </xf-scrollbar>
</template>
