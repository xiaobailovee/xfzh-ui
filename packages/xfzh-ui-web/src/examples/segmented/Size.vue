<script setup lang="ts">
import { ref } from 'vue'
import { XfSegmented } from 'xfzh-ui-vue'

const value = ref('中')
</script>

<template>
  <xf-space direction="vertical" :size="16">
    <xf-segmented v-model="value" size="sm" :options="['小', '中', '大']" />
    <xf-segmented v-model="value" size="md" :options="['小', '中', '大']" />
    <xf-segmented v-model="value" size="lg" :options="['小', '中', '大']" />
  </xf-space>
</template>
