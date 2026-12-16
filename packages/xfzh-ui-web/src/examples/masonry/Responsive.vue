<script setup lang="ts">
import { XfMasonry } from '@xfzh/ui'

const columns = { xs: 1, sm: 2, md: 3, lg: 4 }
const gutter = { xs: 8, md: 12, lg: 16 }
const heights = [96, 140, 72, 120, 88, 150, 64, 112]
</script>

<template>
  <xf-masonry :columns="columns" :gutter="gutter">
    <div v-for="(height, index) in heights" :key="index" class="card" :style="{ height: `${height}px` }">
      卡片 {{ index + 1 }}
    </div>
  </xf-masonry>
</template>

<style scoped>
.card {
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--xf-color-border);
  border-radius: 8px;
  background: var(--xf-color-bg-muted);
  color: var(--xf-color-text-secondary);
  font-size: 13px;
}
</style>
