<script setup lang="ts">
import { XfCol, XfRow } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-grid-stack">
    <xf-row :gutter="8">
      <xf-col flex="200px"><div class="doc-grid-cell">200px</div></xf-col>
      <xf-col flex="auto"><div class="doc-grid-cell doc-grid-cell--alt">auto</div></xf-col>
    </xf-row>
    <xf-row :gutter="8">
      <xf-col :flex="2"><div class="doc-grid-cell">flex 2</div></xf-col>
      <xf-col :flex="1"><div class="doc-grid-cell doc-grid-cell--alt">flex 1</div></xf-col>
      <xf-col flex="120px"><div class="doc-grid-cell">120px</div></xf-col>
    </xf-row>
  </div>
</template>
