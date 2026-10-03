<script setup lang="ts">
import { ref } from 'vue'
import { XfAffix, XfButton } from 'xfzh-ui-vue'

const left = ref<HTMLElement | null>(null)
const right = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="doc-affix-pair">
    <div class="doc-affix-stage">
      <div ref="left" class="doc-affix-stage__scroll">
        <p>左侧独立滚动。</p>
        <xf-affix v-if="left" :target="left" :offset-top="8">
          <xf-button size="sm" type="primary">左侧固钉</xf-button>
        </xf-affix>
        <p v-for="n in 14" :key="n">左侧第 {{ n }} 段。</p>
      </div>
    </div>
    <div class="doc-affix-stage">
      <div ref="right" class="doc-affix-stage__scroll">
        <p>右侧独立滚动。</p>
        <xf-affix v-if="right" :target="right" :offset-top="8">
          <xf-button size="sm">右侧固钉</xf-button>
        </xf-affix>
        <p v-for="n in 14" :key="n">右侧第 {{ n }} 段。</p>
      </div>
    </div>
  </div>
</template>
