<script setup lang="ts">
import { XfWatermark } from 'xfzh-ui-vue'
</script>

<template>
  <xf-watermark :content="['内部资料', '请勿外传']">
    <div class="doc-watermark-stage">
      <p>多行文案会垂直居中叠印，适合写密级和来源。</p>
    </div>
  </xf-watermark>
</template>
