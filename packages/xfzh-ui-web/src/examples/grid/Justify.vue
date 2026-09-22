<script setup lang="ts">
import { XfCol, XfRow } from 'xfzh-ui-vue'

const modes = ['start', 'center', 'end', 'space-between', 'space-around', 'space-evenly'] as const
</script>

<template>
  <div class="doc-grid-stack">
    <div v-for="mode in modes" :key="mode" class="doc-grid-caption">
      <span>{{ mode }}</span>
      <xf-row :gutter="8" :justify="mode">
        <xf-col :span="4"><div class="doc-grid-cell">4</div></xf-col>
        <xf-col :span="4"><div class="doc-grid-cell doc-grid-cell--alt">4</div></xf-col>
        <xf-col :span="4"><div class="doc-grid-cell">4</div></xf-col>
      </xf-row>
    </div>
  </div>
</template>
