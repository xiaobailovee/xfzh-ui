<script setup lang="ts">
import { XfWatermark } from 'xfzh-ui-vue'
</script>

<template>
  <xf-watermark
    content="RESTRICTED"
    :rotate="-30"
    :gap="[140, 120]"
    :font="{ color: 'rgba(194, 91, 86, 0.18)', fontSize: 18 }"
  >
    <div class="doc-watermark-stage">
      <p>可调整角度、间距与文字颜色。数字颜色使用主题中的标记色，透明度偏低以免压过正文。</p>
    </div>
  </xf-watermark>
</template>
