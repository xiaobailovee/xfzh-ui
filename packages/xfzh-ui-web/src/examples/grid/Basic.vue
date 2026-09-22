<script setup lang="ts">
import { XfCol, XfRow } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-grid-stack">
    <xf-row :gutter="8">
      <xf-col :span="24"><div class="doc-grid-cell">24</div></xf-col>
    </xf-row>
    <xf-row :gutter="8">
      <xf-col :span="12"><div class="doc-grid-cell">12</div></xf-col>
      <xf-col :span="12"><div class="doc-grid-cell doc-grid-cell--alt">12</div></xf-col>
    </xf-row>
    <xf-row :gutter="8">
      <xf-col :span="8"><div class="doc-grid-cell">8</div></xf-col>
      <xf-col :span="8"><div class="doc-grid-cell doc-grid-cell--alt">8</div></xf-col>
      <xf-col :span="8"><div class="doc-grid-cell">8</div></xf-col>
    </xf-row>
    <xf-row :gutter="8">
      <xf-col v-for="item in 4" :key="item" :span="6">
        <div class="doc-grid-cell" :class="{ 'doc-grid-cell--alt': item % 2 === 0 }">6</div>
      </xf-col>
    </xf-row>
    <xf-row :gutter="8">
      <xf-col v-for="item in 6" :key="item" :span="4">
        <div class="doc-grid-cell" :class="{ 'doc-grid-cell--alt': item % 2 === 0 }">4</div>
      </xf-col>
    </xf-row>
  </div>
</template>
