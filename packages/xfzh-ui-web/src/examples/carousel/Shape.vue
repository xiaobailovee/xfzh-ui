<script setup lang="ts">
import { XfCarousel, XfCarouselItem } from 'xfzh-ui-vue'
import type { XfCarouselIndicatorShape } from 'xfzh-ui-vue'

const shapes: Array<{ value: XfCarouselIndicatorShape; label: string }> = [
  { value: 'bar', label: '长条' },
  { value: 'dot', label: '圆点' },
  { value: 'number', label: '数字' },
]
</script>

<template>
  <div class="shape-grid">
    <div v-for="shape in shapes" :key="shape.value" class="shape-item">
      <p class="shape-label">{{ shape.label }}</p>
      <xf-carousel :height="120" :indicator-shape="shape.value">
        <xf-carousel-item><div class="slide slide-a">第一张</div></xf-carousel-item>
        <xf-carousel-item><div class="slide slide-b">第二张</div></xf-carousel-item>
        <xf-carousel-item><div class="slide slide-c">第三张</div></xf-carousel-item>
      </xf-carousel>
    </div>
  </div>
</template>

<style scoped>
.shape-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.shape-label {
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
  font-size: 16px;
}

.slide-a {
  background: #2e8ba8;
}

.slide-b {
  background: #567d8c;
}

.slide-c {
  background: #1c1e20;
}
</style>
