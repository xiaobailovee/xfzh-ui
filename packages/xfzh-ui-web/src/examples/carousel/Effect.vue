<script setup lang="ts">
import { XfCarousel, XfCarouselItem } from 'xfzh-ui-vue'
import type { XfCarouselEffect } from 'xfzh-ui-vue'

const effects: Array<{ value: XfCarouselEffect; label: string }> = [
  { value: 'slide', label: '滑动' },
  { value: 'fade', label: '淡入淡出' },
  { value: 'cover', label: '画廊聚焦' },
  { value: 'card', label: '3D 卡片' },
]

const slides = ['#2e8ba8', '#567d8c', '#1c1e20']
</script>

<template>
  <div class="effect-grid">
    <div v-for="effect in effects" :key="effect.value" class="effect-item">
      <p class="effect-label">{{ effect.label }}</p>
      <xf-carousel :height="140" :effect="effect.value" arrow="always">
        <xf-carousel-item v-for="(color, index) in slides" :key="color">
          <div class="slide" :style="{ background: color }">第 {{ index + 1 }} 张</div>
        </xf-carousel-item>
      </xf-carousel>
    </div>
  </div>
</template>

<style scoped>
.effect-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.effect-label {
  margin: 0 0 8px;
  font-size: var(--xf-font-size-s);
  color: var(--xf-color-text-secondary);
}

.slide {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #fff;
  font-size: 18px;
  letter-spacing: 2px;
}
</style>
