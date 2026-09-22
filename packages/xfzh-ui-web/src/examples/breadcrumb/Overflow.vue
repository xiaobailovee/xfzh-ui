<script setup lang="ts">
import { ref } from 'vue'
import { XfBreadcrumb, XfSlider } from 'xfzh-ui-vue'

const maxCount = ref(3)
const items = [
  { key: 'home', label: '首页' },
  { key: 'lib', label: '文库' },
  { key: 'ink', label: '青墨' },
  { key: 'paper', label: '宣纸' },
  { key: 'notes', label: '札记' },
  { key: 'draft', label: '草稿' },
]
</script>

<template>
  <div class="doc-demo-play">
    <xf-breadcrumb :items="items" :max-count="maxCount" />
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">最多显示 {{ maxCount }} 项</span>
      <xf-slider v-model="maxCount" :min="2" :max="6" />
    </div>
  </div>
</template>
