<script setup lang="ts">
import { XfCol, XfRow } from 'xfzh-ui-vue'

const modes = ['top', 'middle', 'bottom', 'stretch'] as const
</script>

<template>
  <div class="doc-grid-stack">
    <div v-for="mode in modes" :key="mode" class="doc-grid-caption">
      <span>{{ mode }}</span>
      <xf-row :gutter="8" :align="mode" class="doc-grid-align">
        <xf-col :span="6">
          <div class="doc-grid-cell">短栏</div>
        </xf-col>
        <xf-col :span="6">
          <div class="doc-grid-cell doc-grid-cell--alt doc-grid-cell--tall">两行<br />高度</div>
        </xf-col>
        <xf-col :span="6">
          <div class="doc-grid-cell">短栏</div>
        </xf-col>
      </xf-row>
    </div>
  </div>
</template>
