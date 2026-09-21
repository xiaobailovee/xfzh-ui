<script setup lang="ts">
import { ref } from 'vue'
import { XfBackTop, XfSlider } from 'xfzh-ui-vue'

const visibilityHeight = ref(80)
const scroller = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="doc-demo-play">
    <div class="doc-backtop-stage">
      <div ref="scroller" class="doc-backtop-stage__scroll">
        <p v-for="n in 24" :key="n">滚动超过 {{ visibilityHeight }}px 后显示按钮。第 {{ n }} 行。</p>
      </div>
      <xf-back-top
        v-if="scroller"
        :target="scroller"
        :visibility-height="visibilityHeight"
        :right="16"
        :bottom="16"
      />
    </div>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">显示高度 {{ visibilityHeight }}</span>
      <xf-slider v-model="visibilityHeight" :min="0" :max="200" />
    </div>
  </div>
</template>
