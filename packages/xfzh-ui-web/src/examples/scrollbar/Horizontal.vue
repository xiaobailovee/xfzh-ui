<script setup lang="ts">
import { XfScrollbar } from 'xfzh-ui-vue'
</script>

<template>
  <xf-scrollbar :height="88">
    <div class="doc-scroll-wide">
      <span v-for="n in 16" :key="n" class="doc-grid-cell">栏目 {{ n }}</span>
    </div>
  </xf-scrollbar>
</template>
