<script setup lang="ts">
import { XfMasonry } from '@xfzh/ui'

const heights = [120, 72, 150, 96, 58, 132, 88, 110, 64, 144, 80, 100]
const palette = ['#2e8ba8', '#6fb3c6', '#c4976a', '#7a9bb8', '#8fb9a8', '#b48a9e']
</script>

<template>
  <xf-masonry :columns="3" :gutter="12">
    <div
      v-for="(height, index) in heights"
      :key="index"
      class="brick"
      :style="{ height: `${height}px`, background: palette[index % palette.length] }"
    >
      {{ index + 1 }}
    </div>
  </xf-masonry>
</template>

<style scoped>
.brick {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
}
</style>
