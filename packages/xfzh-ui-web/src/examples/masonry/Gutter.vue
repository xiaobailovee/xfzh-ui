<script setup lang="ts">
import { XfMasonry, XfSlider } from '@xfzh/ui'
import type { XfMasonryColumns } from '@xfzh/ui'
import { computed, ref } from 'vue'

const gutter = ref(12)
const heights = [110, 70, 140, 90, 60, 128, 84]
const columns: XfMasonryColumns = { xs: 1, sm: 2, md: 3, lg: 4 }
const pair = computed<[number, number]>(() => [gutter.value, gutter.value * 2])
</script>

<template>
  <div class="doc-demo-play">
    <xf-masonry :columns="columns" :gutter="pair">
      <div v-for="(height, index) in heights" :key="index" class="tile" :style="{ height: `${height}px` }">
        {{ index + 1 }}
      </div>
    </xf-masonry>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">横向间距 {{ gutter }}，纵向为 2 倍</span>
      <xf-slider v-model="gutter" :min="0" :max="24" />
    </div>
  </div>
</template>

<style scoped>
.tile {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: var(--xf-color-primary-soft);
  color: var(--xf-color-primary);
  font-size: 15px;
  font-weight: 600;
}
</style>
