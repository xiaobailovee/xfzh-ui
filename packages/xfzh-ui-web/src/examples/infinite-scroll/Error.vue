<script setup lang="ts">
import { ref } from 'vue'
import { XfInfiniteScroll } from '@xfzh/ui'

const items = ref(Array.from({ length: 8 }, (_, i) => `记录 ${i + 1}`))
const error = ref('加载失败，请检查网络')
</script>

<template>
  <xf-infinite-scroll :error="error" :height="180" class="box" @retry="error = ''">
    <div v-for="item in items" :key="item" class="row">{{ item }}</div>
  </xf-infinite-scroll>
</template>

<style scoped>
.box { border: 1px solid var(--xf-color-border); border-radius: var(--xf-radius-m); }
.row { padding: 0 14px; height: 40px; line-height: 40px; border-bottom: 1px solid var(--xf-color-border); font-size: var(--xf-font-size-s); }
</style>
