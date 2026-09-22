<script setup lang="ts">
import { XfCol, XfRow } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-grid-stack">
    <xf-row :gutter="8">
      <xf-col :span="8"><div class="doc-grid-cell">span 8</div></xf-col>
      <xf-col :span="8" :offset="8"><div class="doc-grid-cell doc-grid-cell--alt">span 8 · offset 8</div></xf-col>
    </xf-row>
    <xf-row :gutter="8">
      <xf-col :span="6" :offset="6"><div class="doc-grid-cell">span 6 · offset 6</div></xf-col>
      <xf-col :span="6" :offset="6"><div class="doc-grid-cell doc-grid-cell--alt">span 6 · offset 6</div></xf-col>
    </xf-row>
    <xf-row :gutter="8">
      <xf-col :span="12" :offset="6"><div class="doc-grid-cell">span 12 · offset 6</div></xf-col>
    </xf-row>
  </div>
</template>
