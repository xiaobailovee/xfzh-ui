<script setup lang="ts">
import { ref } from 'vue'
import { XfSlider, XfTabs } from 'xfzh-ui-vue'

const gutter = ref(16)
</script>

<template>
  <div class="doc-demo-play">
    <xf-tabs
      :gutter="gutter"
      :items="[
        { name: 'a', label: '札记', content: '标签间距可连续调节。' },
        { name: 'b', label: '文库', content: '适合标签文案较短时拉开。' },
        { name: 'c', label: '检索', content: '当前间距用于水平排布。' },
      ]"
    />
    <div class="doc-demo-toolbar">
      <span class="doc-demo-field">间距 {{ gutter }}</span>
      <xf-slider v-model="gutter" :min="0" :max="48" />
    </div>
  </div>
</template>
