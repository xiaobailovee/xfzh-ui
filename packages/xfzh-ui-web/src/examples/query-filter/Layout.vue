<script setup lang="ts">
import { ref } from 'vue'
import { XfQueryFilter } from '@xfzh/ui'
import type { XfQueryField } from '@xfzh/ui'

const fields: XfQueryField[] = [
  { name: 'keyword', label: '关键字', span: 2 },
  { name: 'range', label: '时间范围', type: 'daterange', span: 2 },
  { name: 'min', label: '最小数量', type: 'number' },
  { name: 'max', label: '最大数量', type: 'number' },
  { name: 'source', label: '来源', type: 'select', multiple: true, filterable: true, options: [{ label: '站内', value: 'site' }, { label: '外部', value: 'out' }, { label: '导入', value: 'import' }] },
]
const model = ref<Record<string, unknown>>({})
</script>

<template>
  <xf-query-filter v-model="model" :fields="fields" :columns="2" :default-collapsed-rows="2" :label-width="80" />
</template>
