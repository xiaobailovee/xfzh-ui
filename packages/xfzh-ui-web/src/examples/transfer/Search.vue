<script setup lang="ts">
import { ref } from 'vue'
import { XfTransfer } from '@xfzh/ui'

const target = ref([])
const data = ['杭州', '苏州', '扬州', '泉州'].map((label) => ({ key: label, label }))
</script>

<template>
  <xf-transfer v-model="target" :data="data" show-search :titles="['城市', '已选']" filter-placeholder="搜索" />
</template>
