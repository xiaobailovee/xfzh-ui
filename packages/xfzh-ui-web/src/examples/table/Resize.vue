<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', width: 100, resizable: true },
  { key: 'dept', title: '部门', width: 120, resizable: true },
  { key: 'role', title: '岗位', width: 160, resizable: true },
  { key: 'joined', title: '入职日期', width: 140, resizable: true },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', role: '视觉设计', joined: '2023-04-12' },
  { id: 2, name: '林舟', dept: '研发', role: '前端工程师', joined: '2022-11-03' },
  { id: 3, name: '苏晚', dept: '研发', role: '后端工程师', joined: '2024-01-20' },
]
</script>

<template>
  <xf-table :columns="columns" :data="data" :toolbar="false" border-vertical />
</template>
