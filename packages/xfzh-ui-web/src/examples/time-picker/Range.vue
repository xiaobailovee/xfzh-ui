<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfTimePicker } from 'xfzh-ui-vue'

const range = ref<string[]>([])
</script>

<template>
  <xf-space direction="vertical">
    <xf-time-picker v-model="range" range value-format="HH:mm:ss" />
    <span>{{ range.length ? range.join(' 至 ') : '未选择' }}</span>
  </xf-space>
</template>
