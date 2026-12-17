<script setup lang="ts">
import { XfProTable, type XfTableColumn, type XfTableRow } from '@xfzh/ui'

const columns: XfTableColumn[] = [
  { key: 'name', title: '商品名称' },
  { key: 'category', title: '分类', width: 100 },
  { key: 'status', title: '状态' },
]
const data: XfTableRow[] = [
  { id: 1, name: '无线键盘', category: '数码', status: '在售' },
  { id: 2, name: '保温杯', category: '生活', status: '在售' },
  { id: 3, name: '帆布包', category: '服饰', status: '售罄' },
]
</script>

<template>
  <xf-pro-table :searchable="false" :columns="columns" :data="data" />
</template>
