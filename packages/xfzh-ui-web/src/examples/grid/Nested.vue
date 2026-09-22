<script setup lang="ts">
import { XfCol, XfRow } from 'xfzh-ui-vue'
</script>

<template>
  <xf-row :gutter="12">
    <xf-col :span="12">
      <div class="doc-grid-nest">
        <xf-row :gutter="8">
          <xf-col :span="12"><div class="doc-grid-cell">内 12</div></xf-col>
          <xf-col :span="12"><div class="doc-grid-cell doc-grid-cell--alt">内 12</div></xf-col>
        </xf-row>
      </div>
    </xf-col>
    <xf-col :span="12">
      <div class="doc-grid-nest">
        <xf-row :gutter="8">
          <xf-col :span="8"><div class="doc-grid-cell">内 8</div></xf-col>
          <xf-col :span="8"><div class="doc-grid-cell doc-grid-cell--alt">内 8</div></xf-col>
          <xf-col :span="8"><div class="doc-grid-cell">内 8</div></xf-col>
        </xf-row>
      </div>
    </xf-col>
  </xf-row>
</template>
