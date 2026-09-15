<script setup lang="ts">
import { ref } from 'vue'
import { XfBackTop } from 'xfzh-ui-vue'

const scroller = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="doc-backtop-stage">
    <div ref="scroller" class="doc-backtop-stage__scroll">
      <p v-for="n in 24" :key="n">在区域内滚动，超过设定高度后右下角出现按钮。第 {{ n }} 行。</p>
    </div>
    <xf-back-top
      v-if="scroller"
      :target="scroller"
      :visibility-height="80"
      :right="16"
      :bottom="16"
    />
  </div>
</template>
