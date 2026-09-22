<script setup lang="ts">
import { XfCol, XfRow } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-grid-stack">
    <xf-row :gutter="8">
      <xf-col :span="6" :order="3"><div class="doc-grid-cell">order 3</div></xf-col>
      <xf-col :span="6" :order="1"><div class="doc-grid-cell doc-grid-cell--alt">order 1</div></xf-col>
      <xf-col :span="6" :order="2"><div class="doc-grid-cell">order 2</div></xf-col>
      <xf-col :span="6" :order="4"><div class="doc-grid-cell doc-grid-cell--alt">order 4</div></xf-col>
    </xf-row>
    <xf-row :gutter="8">
      <xf-col :span="8" :push="8"><div class="doc-grid-cell">span 8 · push 8</div></xf-col>
      <xf-col :span="8" :pull="8"><div class="doc-grid-cell doc-grid-cell--alt">span 8 · pull 8</div></xf-col>
    </xf-row>
  </div>
</template>
