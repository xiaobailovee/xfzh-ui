<script setup lang="ts">
import { ref } from 'vue'
import { XfBackTop, XfSlider } from 'xfzh-ui-vue'

const right = ref(16)
const bottom = ref(16)
const scroller = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="doc-demo-play">
    <div class="doc-backtop-stage">
      <div ref="scroller" class="doc-backtop-stage__scroll">
        <p v-for="n in 24" :key="n">调整按钮相对右下角的距离。第 {{ n }} 行。</p>
      </div>
      <xf-back-top
        v-if="scroller"
        :target="scroller"
        :visibility-height="80"
        :right="right"
        :bottom="bottom"
      />
    </div>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">距右 {{ right }}</span>
      <xf-slider v-model="right" :min="0" :max="48" />
      <span class="doc-demo-field">距底 {{ bottom }}</span>
      <xf-slider v-model="bottom" :min="0" :max="48" />
    </div>
  </div>
</template>
