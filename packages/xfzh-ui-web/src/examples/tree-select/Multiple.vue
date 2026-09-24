<script setup lang="ts">
import { ref } from 'vue'
import { XfSpace, XfTreeSelect } from 'xfzh-ui-vue'
const value = ref(['ui'])
const data = [
  { label: '设计', value: 'design', children: [{ label: '界面', value: 'ui' }, { label: '品牌', value: 'brand' }] },
  { label: '工程', value: 'eng', children: [{ label: '前端', value: 'fe' }] },
]
</script>
<template>
  <xf-space direction="vertical">
    <xf-tree-select v-model="value" :data="data" multiple default-expand-all style="width: 280px" />
    <xf-tree-select v-model="value" :data="data" multiple check-strictly filterable style="width: 280px" />
  </xf-space>
</template>
