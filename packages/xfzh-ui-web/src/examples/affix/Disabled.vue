<script setup lang="ts">
import { ref } from 'vue'
import { XfAffix, XfButton, XfSwitch } from 'xfzh-ui-vue'

const scroller = ref<HTMLElement | null>(null)
const disabled = ref(false)
</script>

<template>
  <div class="doc-demo-play">
    <div class="doc-affix-stage">
      <div ref="scroller" class="doc-affix-stage__scroll">
        <p v-for="n in 5" :key="`a-${n}`">关闭禁用后才会吸顶。第 {{ n }} 段。</p>
        <xf-affix v-if="scroller" :target="scroller" :offset-top="8" :disabled="disabled">
          <xf-button type="primary">{{ disabled ? '未固定' : '已固定' }}</xf-button>
        </xf-affix>
        <p v-for="n in 14" :key="`b-${n}`">继续滚动观察固定状态。第 {{ n }} 段。</p>
      </div>
    </div>
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">禁用固定</span>
      <xf-switch v-model="disabled" />
    </div>
  </div>
</template>
