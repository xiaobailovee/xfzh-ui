<script setup lang="ts">
import { ref } from 'vue'
import { XfAffix, XfButton, XfSlider } from 'xfzh-ui-vue'

const scroller = ref<HTMLElement | null>(null)
const offset = ref(16)
</script>

<template>
  <div class="doc-demo-play">
    <div class="doc-affix-stage">
      <div ref="scroller" class="doc-affix-stage__scroll">
        <p v-for="n in 5" :key="`a-${n}`">顶部留白会随偏移变化。第 {{ n }} 段。</p>
        <xf-affix v-if="scroller" :target="scroller" :offset-top="offset">
          <xf-button type="primary">偏移 {{ offset }}px</xf-button>
        </xf-affix>
        <p v-for="n in 14" :key="`b-${n}`">滚动后按钮与容器顶部的距离等于当前偏移。第 {{ n }} 段。</p>
      </div>
    </div>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">顶部偏移 {{ offset }}</span>
      <xf-slider v-model="offset" :min="0" :max="48" />
    </div>
  </div>
</template>
