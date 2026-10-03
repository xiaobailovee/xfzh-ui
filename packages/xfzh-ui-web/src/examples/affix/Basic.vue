<script setup lang="ts">
import { ref } from 'vue'
import { XfAffix, XfButton } from 'xfzh-ui-vue'

const scroller = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="doc-affix-stage">
    <div ref="scroller" class="doc-affix-stage__scroll">
      <p v-for="n in 6" :key="`a-${n}`">滚动容器上方内容。第 {{ n }} 段。</p>
      <xf-affix v-if="scroller" :target="scroller" :offset-top="8">
        <xf-button type="primary">吸顶按钮</xf-button>
      </xf-affix>
      <p v-for="n in 16" :key="`b-${n}`">继续向下滚动，按钮保持在容器顶部。第 {{ n }} 段。</p>
    </div>
  </div>
</template>
