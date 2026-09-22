<script setup lang="ts">
import { XfCol, XfRow } from 'xfzh-ui-vue'
</script>

<template>
  <div class="doc-grid-stack">
    <div class="doc-grid-caption">
      <span>换行</span>
      <xf-row :gutter="8">
        <xf-col v-for="item in 6" :key="item" :span="8">
          <div class="doc-grid-cell" :class="{ 'doc-grid-cell--alt': item % 2 === 0 }">{{ item }}</div>
        </xf-col>
      </xf-row>
    </div>
    <div class="doc-grid-caption">
      <span>不换行</span>
      <div class="doc-grid-scroll">
        <xf-row :gutter="8" :wrap="false">
          <xf-col v-for="item in 6" :key="item" :span="8">
            <div class="doc-grid-cell" :class="{ 'doc-grid-cell--alt': item % 2 === 0 }">{{ item }}</div>
          </xf-col>
        </xf-row>
      </div>
    </div>
  </div>
</template>
