<script setup lang="ts">
import { ref } from 'vue'
import { XfButton, XfScrollbar, XfSpace } from 'xfzh-ui-vue'

const count = ref(3)
</script>

<template>
  <xf-space direction="vertical" :size="12" style="width: 100%">
    <xf-space>
      <xf-button @click="count += 1">增加一行</xf-button>
      <xf-button :disabled="count <= 1" @click="count = Math.max(1, count - 1)">减少一行</xf-button>
    </xf-space>
    <xf-scrollbar :max-height="160">
      <p v-for="n in count" :key="n" class="doc-scroll-line">内容不足时不出现滚动条。当前共 {{ count }} 行，这是第 {{ n }} 行。</p>
    </xf-scrollbar>
  </xf-space>
</template>
