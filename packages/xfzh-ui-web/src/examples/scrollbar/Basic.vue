<script setup lang="ts">
import { XfScrollbar } from 'xfzh-ui-vue'
</script>

<template>
  <xf-scrollbar :height="180">
    <p v-for="n in 18" :key="n" class="doc-scroll-line">滚动查看自定义纵向滚动条。第 {{ n }} 行。</p>
  </xf-scrollbar>
</template>
