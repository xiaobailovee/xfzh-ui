<script setup lang="ts">
import { XfCarousel, XfCarouselItem } from 'xfzh-ui-vue'
</script>

<template>
  <xf-carousel height="180px" autoplay :interval="2500" seamless>
    <xf-carousel-item><div class="slide slide-a">无缝循环轮播</div></xf-carousel-item>
    <xf-carousel-item><div class="slide slide-b">悬停时暂停</div></xf-carousel-item>
    <xf-carousel-item><div class="slide slide-c">到尾接着开头</div></xf-carousel-item>
  </xf-carousel>
</template>

<style scoped>
.slide {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: #fff;
  font-size: 18px;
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
