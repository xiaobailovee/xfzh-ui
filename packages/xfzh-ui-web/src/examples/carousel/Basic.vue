<script setup lang="ts">
import { XfCarousel, XfCarouselItem } from 'xfzh-ui-vue'

const slides = ['溪蓝 #2e8ba8', '浅滩 #d8eef4', '墨石 #1c1e20']
</script>

<template>
  <xf-carousel height="220px" arrow="always">
    <xf-carousel-item v-for="(slide, index) in slides" :key="slide">
      <div class="slide" :data-tone="index">{{ slide }}</div>
    </xf-carousel-item>
  </xf-carousel>
</template>

<style scoped>
.slide {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #fff;
  font-size: 22px;
  letter-spacing: 2px;
}

.slide[data-tone='0'] {
  background: #2e8ba8;
}

.slide[data-tone='1'] {
  background: #6fb3c6;
}

.slide[data-tone='2'] {
  background: #1c1e20;
}
</style>
