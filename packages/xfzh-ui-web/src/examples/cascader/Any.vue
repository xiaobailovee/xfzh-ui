<script setup lang="ts">
import { ref } from 'vue'
import { XfCascader, XfSpace } from 'xfzh-ui-vue'
const any = ref([])
const found = ref([])
const options = [
  { label: '文具', value: 'pen', children: [{ label: '笔记本', value: 'note' }, { label: '钢笔', value: 'ink' }] },
  { label: '纸张', value: 'paper', children: [{ label: '信纸', value: 'letter' }] },
]
</script>
<template>
  <xf-space direction="vertical">
    <xf-cascader v-model="any" :options="options" change-on-select />
    <xf-cascader v-model="found" :options="options" filterable placeholder="搜索" />
  </xf-space>
</template>
