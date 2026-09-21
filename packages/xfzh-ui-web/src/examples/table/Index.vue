<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'index', title: '序号', type: 'index', width: 64 },
  { key: 'name', title: '姓名' },
  { key: 'dept', title: '部门' },
  { key: 'role', title: '岗位' },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', role: '视觉设计' },
  { id: 2, name: '林舟', dept: '研发', role: '前端工程师' },
  { id: 3, name: '苏晚', dept: '研发', role: '后端工程师' },
]
</script>

<template>
  <xf-table :columns="columns" :data="data" :toolbar="false" />
</template>
