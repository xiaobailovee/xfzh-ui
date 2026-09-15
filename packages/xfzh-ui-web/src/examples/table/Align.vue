<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', headerAlign: 'left', align: 'left' },
  { key: 'dept', title: '部门', headerAlign: 'center', align: 'center' },
  { key: 'score', title: '绩效', headerAlign: 'right', align: 'right', width: 100 },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', dept: '设计', score: 92 },
  { id: 2, name: '林舟', dept: '研发', score: 88 },
  { id: 3, name: '苏晚', dept: '研发', score: 95 },
]
</script>

<template>
  <xf-table :columns="columns" :data="data" :toolbar="false" />
</template>
