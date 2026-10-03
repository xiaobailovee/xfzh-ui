<script setup lang="ts">
import { ref } from 'vue'
import { XfSegmented } from 'xfzh-ui-vue'

const value = ref('日')
</script>

<template>
  <xf-space direction="vertical" :size="12">
    <xf-segmented v-model="value" :options="['日', '周', '月', '年']" />
    <span class="doc-muted">当前：{{ value }}</span>
  </xf-space>
</template>
