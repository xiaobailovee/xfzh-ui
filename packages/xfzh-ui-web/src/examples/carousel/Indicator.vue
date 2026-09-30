<script setup lang="ts">
import { ref } from 'vue'
import { XfCarousel, XfCarouselItem } from 'xfzh-ui-vue'

const current = ref(0)
</script>

<template>
  <p>当前第 {{ current + 1 }} 张</p>
  <xf-carousel v-model:active-index="current" height="150px" arrow="never">
    <xf-carousel-item><div class="slide">第一张</div></xf-carousel-item>
    <xf-carousel-item><div class="slide">第二张</div></xf-carousel-item>
    <xf-carousel-item><div class="slide">第三张</div></xf-carousel-item>
  </xf-carousel>
</template>

<style scoped>
.slide {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  background: #6fb3c6;
  color: #fff;
  font-size: 18px;
}
</style>
