<script setup lang="ts">
import { ref } from 'vue'
import { XBackTop } from 'xfzh-ui-vue'

const scroller = ref<HTMLElement | null>(null)
</script>

<template>
  <div class="doc-backtop-stage">
    <div ref="scroller" class="doc-backtop-stage__scroll">
      <p v-for="n in 24" :key="n">自定义按钮内容。第 {{ n }} 行。</p>
    </div>
    <x-back-top
      v-if="scroller"
      :target="scroller"
      :visibility-height="80"
      :right="16"
      :bottom="16"
    >
      顶部
    </x-back-top>
  </div>
</template>
