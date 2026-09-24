<script setup lang="ts">
import { ref } from 'vue'
import { XfRadioGroup } from 'xfzh-ui-vue'
const value = ref('light')
const options = [
  { label: '浅色', value: 'light' },
  { label: '深色', value: 'dark' },
  { label: '跟随系统', value: 'system' },
]
</script>
<template><xf-radio-group v-model="value" :options="options" /></template>
