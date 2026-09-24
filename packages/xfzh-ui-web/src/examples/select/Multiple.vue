<script setup lang="ts">
import { ref } from 'vue'
import { XfSelect } from 'xfzh-ui-vue'
const value = ref(['blue', 'green'])
const options = [
  { label: '溪蓝', value: 'blue' },
  { label: '松绿', value: 'green' },
  { label: '暖黄', value: 'sand' },
  { label: '朱砂', value: 'cinnabar' },
]
</script>
<template><xf-select v-model="value" :options="options" multiple clearable :max-tag-count="2" style="width: 280px" /></template>
