<script setup lang="ts">
import { XfScrollbar } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-scroll-dark">
    <xf-scrollbar theme="dark" always :height="180">
      <p v-for="n in 16" :key="n" class="doc-scroll-line">深色轨道上的浅色滑块。第 {{ n }} 行。</p>
    </xf-scrollbar>
  </div>
</template>
