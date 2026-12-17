<script setup lang="ts">
import { ref } from 'vue'
import { XfTransfer } from '@xfzh/ui'

const target = ref(['note'])
const data = [
  { key: 'note', label: '笔记', description: '日常记录' },
  { key: 'draft', label: '草稿' },
  { key: 'archive', label: '归档', disabled: true },
]
</script>

<template>
  <xf-transfer v-model="target" :data="data" :titles="['可选项', '已选项']" />
</template>
