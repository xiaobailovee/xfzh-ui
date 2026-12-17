<script setup lang="ts">
import { ref } from 'vue'
import { XfInfiniteScroll } from '@xfzh/ui'

const total = 60
const items = ref(Array.from({ length: 15 }, (_, i) => `第 ${i + 1} 条内容`))
const loading = ref(false)
const finished = ref(false)

function loadMore() {
  if (loading.value || finished.value) return
  loading.value = true
  window.setTimeout(() => {
    const start = items.value.length
    const next = Array.from({ length: 15 }, (_, i) => `第 ${start + i + 1} 条内容`)
    items.value = [...items.value, ...next]
    loading.value = false
    if (items.value.length >= total) finished.value = true
  }, 500)
}
</script>

<template>
  <xf-infinite-scroll :loading="loading" :finished="finished" :height="220" class="box" @load-more="loadMore">
    <div v-for="item in items" :key="item" class="row">{{ item }}</div>
  </xf-infinite-scroll>
</template>

<style scoped>
.box {
  border: 1px solid var(--xf-color-border);
  border-radius: var(--xf-radius-m);
}
.row {
  padding: 0 14px;
  height: 40px;
  line-height: 40px;
  border-bottom: 1px solid var(--xf-color-border);
  font-size: var(--xf-font-size-s);
}
</style>
