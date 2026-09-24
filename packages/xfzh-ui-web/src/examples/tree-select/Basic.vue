<script setup lang="ts">
import { ref } from 'vue'
import { XfTreeSelect } from 'xfzh-ui-vue'
const value = ref()
const data = [
  { label: '设计', value: 'design', children: [{ label: '界面', value: 'ui' }, { label: '品牌', value: 'brand' }] },
  { label: '工程', value: 'eng', children: [{ label: '前端', value: 'fe' }, { label: '后端', value: 'be', disabled: true }] },
]
</script>
<template><xf-tree-select v-model="value" :data="data" clearable /></template>
