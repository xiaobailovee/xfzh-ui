<script setup lang="ts">
import { ref } from 'vue'
import { XfCol, XfRow, XfSlider } from 'xfzh-ui-vue'

const gutterX = ref(16)
const gutterY = ref(12)
</script>

<template>
  <div class="doc-demo-play">
    <xf-row :gutter="[gutterX, gutterY]">
      <xf-col v-for="item in 4" :key="item" :span="12">
        <div class="doc-grid-cell" :class="{ 'doc-grid-cell--alt': item % 2 === 0 }">栏 {{ item }}</div>
      </xf-col>
    </xf-row>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">水平 {{ gutterX }}</span>
      <xf-slider v-model="gutterX" :min="0" :max="48" />
    </div>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">垂直 {{ gutterY }}</span>
      <xf-slider v-model="gutterY" :min="0" :max="48" />
    </div>
  </div>
</template>
