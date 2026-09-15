<script setup lang="ts">
import { XfTable, type XfTableColumn, type XfTableRow } from 'xfzh-ui-vue'

const columns: XfTableColumn[] = [
  { key: 'name', title: '姓名', width: 88 },
  { key: 'jobNo', title: '工号', width: 108, sortable: true },
  { key: 'score', title: '绩效', width: 100, sortable: true, align: 'right', headerAlign: 'right' },
  { key: 'joined', title: '入职日期', sortable: true },
]

const data: XfTableRow[] = [
  { id: 1, name: '陈溪', jobNo: 'XF-1001', score: 92, joined: '2023-04-12' },
  { id: 2, name: '林舟', jobNo: 'XF-1002', score: 88, joined: '2022-11-03' },
  { id: 3, name: '苏晚', jobNo: 'XF-1003', score: 95, joined: '2024-01-20' },
  { id: 4, name: '周衡', jobNo: 'XF-1004', score: 86, joined: '2021-08-16' },
]
</script>

<template>
  <xf-table :columns="columns" :data="data" :toolbar="false" />
</template>
