<script setup lang="ts">
import { XfCol, XfRow } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-grid-stack">
    <p class="doc-demo-field">将总栏数改为 12，span 按 12 栏计算。</p>
    <xf-row :gutter="8" :columns="12">
      <xf-col v-for="item in 4" :key="item" :span="3">
        <div class="doc-grid-cell" :class="{ 'doc-grid-cell--alt': item % 2 === 0 }">3 / 12</div>
      </xf-col>
    </xf-row>
    <xf-row :gutter="8" :columns="12">
      <xf-col :span="4"><div class="doc-grid-cell">4 / 12</div></xf-col>
      <xf-col :span="8"><div class="doc-grid-cell doc-grid-cell--alt">8 / 12</div></xf-col>
    </xf-row>
  </div>
</template>
