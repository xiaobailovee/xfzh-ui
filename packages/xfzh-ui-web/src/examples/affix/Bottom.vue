<script setup lang="ts">
import { ref } from 'vue'
import { XfAffix, XfButton } from 'xfzh-ui-vue'

const scroller = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="doc-affix-stage">
    <div ref="scroller" class="doc-affix-stage__scroll">
      <p v-for="n in 16" :key="`a-${n}`">向下滚动，按钮会吸附在容器底部。第 {{ n }} 段。</p>
      <xf-affix v-if="scroller" :target="scroller" :offset-bottom="8">
        <xf-button type="primary">吸底按钮</xf-button>
      </xf-affix>
      <p v-for="n in 6" :key="`b-${n}`">按钮原始位置附近。第 {{ n }} 段。</p>
    </div>
  </div>
</template>
