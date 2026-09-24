<script setup lang="ts">
import { ref } from 'vue'
import { XfSelect, XfSpace } from 'xfzh-ui-vue'
const value = ref()
const options = ['杭州', '苏州', '扬州', '泉州'].map((label) => ({ label, value: label }))
</script>
<template>
  <xf-space>
    <xf-select v-model="value" :options="options" filterable clearable placeholder="搜索城市" />
    <xf-select model-value="杭州" :options="options" disabled />
  </xf-space>
</template>
