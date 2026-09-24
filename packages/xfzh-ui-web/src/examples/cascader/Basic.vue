<script setup lang="ts">
import { ref } from 'vue'
import { XfCascader } from 'xfzh-ui-vue'
const value = ref([])
const options = [
  { label: '浙江', value: 'zj', children: [{ label: '杭州', value: 'hz', children: [{ label: '西湖', value: 'xh' }] }, { label: '宁波', value: 'nb' }] },
  { label: '江苏', value: 'js', children: [{ label: '苏州', value: 'sz' }] },
]
</script>
<template><xf-cascader v-model="value" :options="options" clearable /></template>
